const cachedItemIds: number[] = [];

export const mockedDb = {
  getItems: async () => cachedItemIds,
};
