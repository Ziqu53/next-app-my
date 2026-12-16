"use server";

export async function greet(name: string): Promise<string> {
  const timestamp = new Date().toISOString();
  return `Привет, ${name}! Время на сервере: ${timestamp}`;
}
