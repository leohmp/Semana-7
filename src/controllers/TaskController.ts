import { Request, Response } from 'express';
import { TaskService } from '../services/TaskService';

export const TaskController = {
 async create(req: Request, res: Response) {
    const { title } = req.body; 

    if (!title) {
      return res.status(400).json({ error: "O título da tarefa é obrigatório." });
    }

    const newTask = await TaskService.create(title);

    // vai retorna o status 201 e os dados da tarefa criada
    return res.status(201).json(newTask);
  },

  //rota que pega tudo
  async getAll(req: Request, res: Response) {
    const allTasks = await TaskService.getAll();
    return res.status(200).json(allTasks);
  },

  //rota que busca uma tarefa especifica pelo id
  async getById(req: Request, res: Response) {
    const id = parseInt(req.params.id); 
    
    const task = await TaskService.getById(id);

    // caso nao encontre
    if (!task) {
      return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    // caso encontre
    return res.status(200).json(task);
  },

  // rota que vai atualizar uma tarefa existente
  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id); 
    const { title, completed } = req.body; 

    const updatedTask = await TaskService.update(id, title, completed);

    if (!updatedTask) {
      return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    return res.status(200).json(updatedTask);
  },

  // rota que apaga uma tarefa
  async delete(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const success = await TaskService.delete(id);

    if (!success) {
      return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    return res.status(204).send(); 
  }
};