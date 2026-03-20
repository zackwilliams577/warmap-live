export function parseWarEvents(text) {
  const strategies = [
    // Strategy 1: Direct parse (ideal case)
    () => JSON.parse(text.trim()),

    // Strategy 2: Extract array with regex (handles extra text around it)
    () => {
      const m = text.match(/\[[\s\S]*\]/);
      if (!m) throw new Error('no array found');
      return JSON.parse(m[0]);
    },

    // Strategy 3: Strip markdown fences then parse
    () => JSON.parse(text.replace(/```json|```/g, '').trim()),
  ];

  for (const fn of strategies) {
    try {
      const result = fn();
      if (Array.isArray(result) && result.length > 0) return result;
    } catch {
      // try next strategy
    }
  }
  throw new Error('All JSON parse strategies failed');
}
