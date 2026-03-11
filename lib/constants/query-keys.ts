export const authKeys = {
  profile: ["profile"] as const,
};

export const snippetKeys = {
  all: (userId: string) => ["snippets", userId] as const,
  single: (id: string) => ["snippet", id] as const,
  shares: (snippetId: string) => ["shares", snippetId] as const,
};