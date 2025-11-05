export const loadTasks = () => {
  try {
    const data = localStorage.getItem('gorevler');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem('gorevler', JSON.stringify(tasks));
  } catch (e) {
    console.error('Kaydedilemedi:', e);
  }
};
