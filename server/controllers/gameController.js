import prisma from "../db/prisma.js";

export async function getCharacters(req, res) {
  const characters = await prisma.character.findMany();

  return res.json(characters);
}
