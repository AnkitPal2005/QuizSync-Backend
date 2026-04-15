const argvMap = new Map<string, number | string | boolean>();

for (const rawArg of process.argv.slice(2)) {
    if (!rawArg.startsWith('--')) {
        continue;
    }

    const [rawKey, rawValue] = rawArg.slice(2).split('=');
    if (!rawKey) {
        continue;
    }

    if (rawValue === undefined || rawValue === '') {
        argvMap.set(rawKey, true);
        continue;
    }

    const numericValue = Number(rawValue);
    argvMap.set(rawKey, Number.isNaN(numericValue) ? rawValue : numericValue);
}

export default argvMap;
