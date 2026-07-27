import { Request, Response } from 'express';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

let tasks: Task[] = [];
let nextId = 1; 

export const TaskController = {
  create(req: Request, res: Response) {
    const { title } = req.body; 

    if (!title) {
      return res.status(400).json({ error: "O título da tarefa é obrigatório." });
    }

    const newTask: Task = {
      id: nextId++,
      title,
      completed: false 
    };

    tasks.push(newTask); 

    // vai retorna o status 201 e os dados da tarefa criada
    return res.status(201).json(newTask);
  },

  //rota que pega tudo
  getAll(req: Request, res: Response) {
    return res.status(200).json(tasks);
  },


  //rota que busca uma tarefa especifica pelo id
  getById(req: Request, res: Response) {
    const id = parseInt(req.params.id); 
    
    const task = tasks.find(tarefa => tarefa.id === id);

    // caso nao encontre
    if (!task) {
      return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    // caso encontre
    return res.status(200).json(task);
  },

  // rota que vai atualizar uma tarefa existente
  update(req: Request, res: Response) {
    const id = parseInt(req.params.id); 
    const { title, completed } = req.body; 

    const taskIndex = tasks.findIndex(tarefa => tarefa.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    if (title !== undefined) {
      tasks[taskIndex].title = title;
    }
    if (completed !== undefined) {
      tasks[taskIndex].completed = completed;
    }

    return res.status(200).json(tasks[taskIndex]);
  },

  // rota que apaga uma tarefa
  delete(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(tarefa => tarefa.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: "Tarefa não encontrada" });
    }

    tasks.splice(taskIndex, 1);

    return res.status(204).send(); 
  }
};