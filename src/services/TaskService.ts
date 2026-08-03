import prisma from '../config/prismaClient';


export const TaskService = {
  async create(title: string) {
    const newTask = await prisma.task.create({
      data: {
        title,
        completed: false
      }
    });
    return newTask;
  },

  async getAll() {
    return await prisma.task.findMany();
  },

  async getById(id: number) {
    return await prisma.task.findUnique({
      where: { id }
    });
  },

  async update(id: number, title?: string, completed?: boolean) {
    //verificando se a tarefa existe 
    const taskExists = await prisma.task.findUnique({ where: { id } });

    if (!taskExists) {
      return null;
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        title: title,
        completed: completed
      }
    });

    return updatedTask;
  },

  async delete(id: number) {
    const taskExists = await prisma.task.findUnique({ where: { id } });

    if (!taskExists) {
      return false;
    }

    await prisma.task.delete({ where: { id } });
    return true;
  }
};