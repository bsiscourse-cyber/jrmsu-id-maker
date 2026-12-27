export const targetTurnForSide = side => (side === 'back' ? Math.PI : 0);

export const sideFromTurn = turn => {
  const normalized = Math.abs(turn % (Math.PI * 2));
  return normalized > Math.PI / 2 && normalized < (3 * Math.PI) / 2 ? 'back' : 'front';
};

export const shouldFlipToSide = (currentTurn, desiredSide) => {
  const currentSide = sideFromTurn(currentTurn);
  const nextTurn = targetTurnForSide(desiredSide);
  if (currentSide === desiredSide) {
    return {
      shouldFlip: false,
      nextTurn: currentTurn,
      direction: currentTurn > 0 ? 1 : -1
    };
  }
  if (desiredSide === 'back') {
    return { shouldFlip: true, nextTurn, direction: 1 };
  }
  return {
    shouldFlip: true,
    nextTurn,
    direction: currentTurn > 0 ? -1 : 1
  };
};

export const createBoundedImageCache = (maxEntries = 6) => {
  const store = new Map();
  return {
    get: key => store.get(key),
    set: (key, value) => {
      if (store.has(key)) store.delete(key);
      store.set(key, value);
      while (store.size > maxEntries) {
        const oldest = store.keys().next().value;
        if (oldest === undefined) break;
        store.delete(oldest);
      }
    },
    delete: key => store.delete(key),
    clear: () => store.clear(),
    size: () => store.size
  };
};
