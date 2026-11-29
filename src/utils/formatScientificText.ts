const OVERESCAPED_LATEX_CMD_REGEX =
  /\\\\(alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega|text|mathrm|mathbf|mathit|mathsf|frac|dfrac|tfrac|sqrt|pm|mp|times|div|cdot|ast|leq|geq|neq|approx|equiv|sim|propto|infty|rightarrow|leftarrow|leftrightarrow|Rightarrow|Leftarrow|longrightarrow|longleftrightarrow|uparrow|downarrow|circ|degree|partial|nabla|sum|prod|int|left|right|overline|underline|hat|bar|vec)\b/g;

const STANDALONE_BARE_LATEX_CMD_REGEX =
  /\\{1,2}(alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega|pm|mp|times|div|cdot|ast|leq|geq|neq|approx|equiv|sim|propto|infty|rightarrow|leftarrow|leftrightarrow|Rightarrow|Leftarrow|longrightarrow|longleftrightarrow|uparrow|downarrow|circ|degree|partial|nabla)\b/g;

function normalizeMathBody(body: string): string {
  return body.replace(OVERESCAPED_LATEX_CMD_REGEX, '\\$1');
}

function normalizeOutsideMathProse(segment: string): string {
  // Protect Markdown links [label](url), bare URLs, and already-created math placeholders
  const protectedTokens: string[] = [];
  const stashPlain = (match: string): string => {
    const token = `\uE000PLAIN${protectedTokens.length}\uE001`;
    protectedTokens.push(match);
    return token;
  };
  const stashMath = (expr: string): string => {
    const token = `\uE000MATH${protectedTokens.length}\uE001`;
    protectedTokens.push(`$${normalizeMathBody(expr)}$`);
    return token;
  };

  let out = segment
    .replace(/\[[^\]]+\]\([^)\s]+\)/g, stashPlain)
    .replace(/https?:\/\/[^\s)>\]"']+/g, stashPlain);

  // Normalize double-escaped dollar \\$ -> \$ so CommonMark renders literal $
  out = out.replace(/\\\\\$/g, '\\$');

  // 1. Compound vitamin D / calcitriol / calcidiol LaTeX formulas written without $ delimiters
  // Examples: 1\alpha,25(\text{OH})_2\text{D}_3, 25(\text{OH})\text{D}, 1,25(OH)_2D_3, 25(OH)D_3
  out = out.replace(
    /\b(?:\d+(?:,\d+)*(?:\\{1,2}(?:alpha|beta))?,?\s*)?\d*\((?:\\{1,2}(?:text|mathrm)\{OH\}|OH)\)(?:_\{?\d+\}?)?(?:\\{1,2}(?:text|mathrm)\{D\}|D)(?:_\{?\d+\}?)?\b/g,
    (match) => {
      if (match.includes('\\') || match.includes('_')) {
        return stashMath(match);
      }
      return match;
    }
  );

  // 2. Bare \frac{...}{...}, \dfrac{...}{...}, \tfrac{...}{...}
  out = out.replace(
    /\\{1,2}(frac|dfrac|tfrac)\{([^{}]+)\}\{([^{}]+)\}/g,
    (_m, cmd, num, den) => stashMath(`\\${cmd}{${num}}{${den}}`)
  );

  // 3. Bare \sqrt{...}
  out = out.replace(/\\{1,2}sqrt\{([^{}]+)\}/g, (_m, inner) =>
    stashMath(`\\sqrt{${inner}}`)
  );

  // 4. Bare chemical ions or super/subscripts like Ca^{2+}, PO_4^{3-}, Mg^{2+}, D_3
  out = out.replace(
    /(?<![A-Za-z0-9_])([A-Za-z0-9()]+(?:(?:\^\{[^{}]+\}|_\{[^{}]+\})+|_\d+(?:\^\{[^{}]+\}|_\{[^{}]+\}|_\d+)*))/g,
    (_m, expr) => stashMath(expr)
  );

  // 5. Bare \text{...}, \mathrm{...}, \mathbf{...} with optional attached subscripts/superscripts
  out = out.replace(
    /\\{1,2}(text|mathrm|mathbf)\{([^{}]+)\}(?:[_^](?:\{[^{}]+\}|\d+))?/g,
    (match) => stashMath(match)
  );

  // 6. Remaining standalone bare LaTeX commands (\alpha, \beta, \Delta, \geq, \times, \rightarrow, etc.)
  out = out.replace(STANDALONE_BARE_LATEX_CMD_REGEX, (_m, cmd) =>
    stashMath(`\\${cmd}`)
  );

  // Restore protected tokens (inserting a thin space only if two $...$ tokens would otherwise collide into $$)
  out = out.replace(/\uE000(PLAIN|MATH)(\d+)\uE001/g, (_m, _kind, idx, offset, full) => {
    const val = protectedTokens[Number(idx)] ?? '';
    const nextIdx = offset + _m.length;
    const nextIsMath = full.slice(nextIdx, nextIdx + 5) === '\uE000MATH';
    if (val.endsWith('$') && nextIsMath) {
      return `${val} `;
    }
    return val;
  });

  return out;
}

function isInsideMarkdownTableRow(text: string, matchIndex: number): boolean {
  const lineStart = text.lastIndexOf('\n', matchIndex - 1) + 1;
  const lineEndRaw = text.indexOf('\n', matchIndex);
  const lineEnd = lineEndRaw === -1 ? text.length : lineEndRaw;
  const line = text.slice(lineStart, lineEnd).trim();
  return line.startsWith('|') || (line.includes('|') && /\|.*\|/.test(line));
}

function processProseSegment(text: string): string {
  let result = text;

  // 1. Convert \[ ... \] and \\[ ... \\] to display math blocks $$ ... $$
  result = result.replace(/\\{1,2}\[([\s\S]*?)\\{1,2}\]/g, (match, inner: string, offset: number) => {
    const trimmed = inner.trim();
    if (!trimmed) return match;
    if (isInsideMarkdownTableRow(result, offset)) {
      return `$${normalizeMathBody(trimmed.replace(/\s*\n\s*/g, ' '))}$`;
    }
    return `\n\n$$\n${normalizeMathBody(trimmed)}\n$$\n\n`;
  });

  // 2. Convert \( ... \) and \\( ... \\) to inline math $ ... $
  result = result.replace(/\\{1,2}\(([\s\S]*?)\\{1,2}\)/g, (match, inner: string) => {
    const trimmed = inner.replace(/\s*\n\s*/g, ' ').trim();
    if (!trimmed) return match;
    return `$${normalizeMathBody(trimmed)}$`;
  });

  // 3. Convert escaped display math \$\$ ... \$\$
  result = result.replace(/\\\$\$([\s\S]*?)\\\$\$/g, (match, inner: string, offset: number) => {
    const trimmed = inner.trim();
    if (!trimmed) return match;
    if (isInsideMarkdownTableRow(result, offset)) {
      return `$${normalizeMathBody(trimmed.replace(/\s*\n\s*/g, ' '))}$`;
    }
    return `\n\n$$\n${normalizeMathBody(trimmed)}\n$$\n\n`;
  });

  // 4. Convert paired escaped inline math \$ ... \$ ONLY when interior looks mathematical
  result = result.replace(/\\\$([^\n$]+?)\\\$/g, (match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return match;
    const looksMath =
      /\\[a-zA-Z]+|[=<>±×÷→↔]|[_^][{0-9a-zA-Z+-]/.test(trimmed) ||
      (/^[A-Za-z0-9().,+\-*/^_{}\s\\]+$/.test(trimmed) &&
        trimmed.length <= 64 &&
        !/^\d[\d.,]*\s+(?:a|y|o|USD|EUR|PEN|MXN)\b/i.test(trimmed));
    if (!looksMath) return match;
    return `$${normalizeMathBody(trimmed)}$`;
  });

  // 5. Ensure standalone $$ ... $$ blocks (outside tables) have blank lines & newlines so remark-math renders block display math
  result = result.replace(/\$\$([\s\S]+?)\$\$/g, (match, inner: string, offset: number) => {
    const trimmed = inner.trim();
    if (!trimmed) return match;
    if (isInsideMarkdownTableRow(result, offset)) {
      return `$${normalizeMathBody(trimmed.replace(/\s*\n\s*/g, ' '))}$`;
    }
    const lineStart = result.lastIndexOf('\n', offset - 1) + 1;
    const beforeOnLine = result.slice(lineStart, offset).trim();
    const afterEndIdx = offset + match.length;
    const nextNewline = result.indexOf('\n', afterEndIdx);
    const afterOnLine = result
      .slice(afterEndIdx, nextNewline === -1 ? result.length : nextNewline)
      .trim();

    if (inner.includes('\n') || (!beforeOnLine && !afterOnLine)) {
      return `\n\n$$\n${normalizeMathBody(trimmed)}\n$$\n\n`;
    }
    return `$$${normalizeMathBody(trimmed)}$$`;
  });

  // 6. Split into math segments ($...$ or $$...$$) vs outside-math prose
  const tokens: string[] = [];
  const mathSegmentRegex = /(\$\$[\s\S]+?\$\$|\$(?!\s)([^\n$]*?\S)?\$)/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;

  while ((m = mathSegmentRegex.exec(result)) !== null) {
    if (m.index > lastIndex) {
      tokens.push(normalizeOutsideMathProse(result.slice(lastIndex, m.index)));
    }
    const mathToken = m[0];
    if (mathToken.startsWith('$$')) {
      tokens.push(`$$${normalizeMathBody(mathToken.slice(2, -2))}$$`);
    } else {
      const inner = mathToken.slice(1, -1).trim();
      tokens.push(`$${normalizeMathBody(inner)}$`);
    }
    lastIndex = mathSegmentRegex.lastIndex;
  }

  if (lastIndex < result.length) {
    tokens.push(normalizeOutsideMathProse(result.slice(lastIndex)));
  }

  return tokens.join('').replace(/\n{3,}/g, '\n\n');
}

export function normalizeScientificMarkdown(raw: string): string {
  if (!raw) return '';
  const normalizedNewlines = raw.replace(/\r\n?/g, '\n');

  // Split by fenced code blocks (```...```) and inline code (`...`)
  // Convert ```latex blocks into ```math so rehype-katex renders them directly
  const codeOrTextRegex = /(```[\s\S]*?```|`[^`\n]+`)/g;
  const parts: string[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeOrTextRegex.exec(normalizedNewlines)) !== null) {
    if (match.index > lastIndex) {
      parts.push(processProseSegment(normalizedNewlines.slice(lastIndex, match.index)));
    }
    const codeBlock = match[0];
    if (codeBlock.startsWith('```latex')) {
      parts.push(codeBlock.replace(/^```latex\b/, '```math'));
    } else {
      parts.push(codeBlock);
    }
    lastIndex = codeOrTextRegex.lastIndex;
  }

  if (lastIndex < normalizedNewlines.length) {
    parts.push(processProseSegment(normalizedNewlines.slice(lastIndex)));
  }

  return parts.join('');
}
