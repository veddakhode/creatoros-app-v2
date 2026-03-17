import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { useToast } from '../components/ui/Toast';
import { Card } from '../components/ui/Card';
import { Plus, MoreVertical, GripVertical, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/Button';

// Mock initial data
const initialColumns = {
  inbound: {
    id: 'inbound',
    title: 'Inbounds',
    color: 'bg-[#FFDAB9]', // Soft Peach
    taskIds: ['deal-1', 'deal-2'],
  },
  negotiating: {
    id: 'negotiating',
    title: 'Negotiating',
    color: 'bg-[#FFFACD]', // Pale Yellow
    taskIds: ['deal-3'],
  },
  active: {
    id: 'active',
    title: 'Active Campaigns',
    color: 'bg-[#ADD8E6]', // Light Blue
    taskIds: ['deal-4'],
  },
  paid: {
    id: 'paid',
    title: 'Paid / Done',
    color: 'bg-[#8FBC8F]', // Sage Green
    taskIds: [],
  },
};

const initialTasks = {
  'deal-1': { id: 'deal-1', content: 'TechGadget Co.', amount: '$2,500' },
  'deal-2': { id: 'deal-2', content: 'Notion Template Sponsor', amount: '$500' },
  'deal-3': { id: 'deal-3', content: 'Beverage Brand', amount: '$1,200' },
  'deal-4': { id: 'deal-4', content: 'Desk Mat Promo', amount: '$3,000' },
};

export function BrandCollabTracker() {
  const [data, setData] = useState({
    tasks: initialTasks,
    columns: initialColumns,
    columnOrder: ['inbound', 'negotiating', 'active', 'paid'],
  });
  const { toast } = useToast();

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const start = data.columns[source.droppableId as keyof typeof data.columns];
    const finish = data.columns[destination.droppableId as keyof typeof data.columns];

    if (start === finish) {
      const newTaskIds = Array.from(start.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...start, taskIds: newTaskIds };
      setData((prev) => ({
        ...prev,
        columns: { ...prev.columns, [newColumn.id]: newColumn },
      }));
      return;
    }

    const startTaskIds = Array.from(start.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = { ...start, taskIds: startTaskIds };

    const finishTaskIds = Array.from(finish.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finish, taskIds: finishTaskIds };

    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    }));
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col pb-20 md:pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black mb-1">Brand Collab Tracker 🤝</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your sponsorships and deals.</p>
        </div>
        <Button className="bg-[#ADD8E6] hover:bg-[#9ccadd] gap-2" onClick={() => toast('New Deal Modal opened', 'success')}>
          <Plus size={18} /> New Deal
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex h-full gap-6 pb-4 px-2">
            {data.columnOrder.map((columnId) => {
              const column = data.columns[columnId as keyof typeof data.columns];
              const tasks = column.taskIds.map((taskId) => data.tasks[taskId as keyof typeof data.tasks]);

              return (
                <div key={column.id} className="w-80 flex-shrink-0 flex flex-col h-full">
                  <div className={`px-4 py-3 border-2 border-black rounded-xl mb-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] font-bold text-lg flex items-center justify-between dark:border-white dark:shadow-[2px_2px_0px_rgba(255,255,255,1)] ${column.color} text-black`}>
                    <div className="flex items-center gap-2">
                      <span>{column.title}</span>
                      <span className="text-sm bg-white border-2 border-black px-2 rounded-full font-bold">{tasks.length}</span>
                    </div>
                  </div>
                  
                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`flex-1 overflow-y-auto p-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl transition-colors ${
                          snapshot.isDraggingOver ? 'bg-black/5 dark:bg-white/5' : ''
                        }`}
                      >
                        {tasks.map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                className={`mb-4 ${snapshot.isDragging ? 'rotate-2 scale-105 z-50' : 'rotate-0 z-0'} transition-transform`}
                              >
                                <Card className="p-4 bg-white hover:bg-[#f9f9f9] shadow-[2px_2px_0px_rgba(0,0,0,1)] active:shadow-none cursor-grab active:cursor-grabbing border-doodle">
                                  <div className="flex justify-between items-start">
                                    <div 
                                      className="cursor-grab hover:bg-black/5 p-1 rounded-md -ml-2 -mt-1"
                                      {...provided.dragHandleProps}
                                    >
                                      <GripVertical size={20} className="text-gray-400" />
                                    </div>
                                    <button className="text-gray-400 hover:text-black">
                                      <MoreVertical size={18} />
                                    </button>
                                  </div>
                                  <p className="font-bold mt-2 leading-tight">{task.content}</p>
                                  <div className="mt-4 flex gap-2 items-center text-green-700 font-bold bg-green-100 px-2 py-1 rounded w-max border-2 border-black border-doodle">
                                    <DollarSign size={14} />
                                    <span className="text-sm">{task.amount}</span>
                                  </div>
                                </Card>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
}
