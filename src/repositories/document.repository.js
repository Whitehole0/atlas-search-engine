import prisma from "../config/db.js";

export const create = (data) => {
  return prisma.document.create({
    data,
  });
};

export const findAll = () => {
  return prisma.document.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  });
};

export const findById = (id) => {
  return prisma.document.findUnique({
    where: {
      id,
    },
  });
};

export const deleteById = (id) => {
  return prisma.document.delete({
    where: {
      id,
    },
  });
};
