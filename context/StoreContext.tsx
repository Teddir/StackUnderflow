import React, { createContext, PropsWithChildren, useContext, useState } from 'react';

export type QuestionStatus = 'open' | 'answered' | 'closed';

export interface Question {
  id: string;
  title: string;
  description: string;
  status: QuestionStatus;
  createdAt: string;
  userId: string;
}

export interface Comment {
  id: string;
  questionId: string;
  content: string;
  createdAt: string;
  userId: string;
}

interface StoreContextType {
  questions: Question[];
  comments: Comment[];
  addQuestion: (title: string, description: string, userId: string) => void;
  updateQuestion: (id: string, updates: Partial<Question>) => void;
  addComment: (questionId: string, content: string, userId: string) => void;
  updateComment: (id: string, content: string) => void;
  getQuestion: (id: string) => Question | undefined;
  getCommentsForQuestion: (questionId: string) => Comment[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const SEED_QUESTIONS: Question[] = [
  {
    id: '1',
    title: 'How do I center a div?',
    description: 'I have tried margin: 0 auto but it does not work. Please help!',
    status: 'open',
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    userId: 'newbie_dev',
  },
  {
    id: '2',
    title: 'React Native vs Flutter',
    description: 'Which one is better for a startup? I know JS but Dart looks cool.',
    status: 'answered',
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    userId: 'tech_lead',
  },
  {
    id: '3',
    title: 'Why is my loop infinite?',
    description: 'while(true) { print("Help"); } - it never stops.',
    status: 'closed',
    createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    userId: 'loop_master',
  }
];

const SEED_COMMENTS: Comment[] = [
  {
    id: 'c1',
    questionId: '1',
    content: 'Try using flexbox! display: flex; justify-content: center; align-items: center;',
    createdAt: new Date(Date.now() - 80000000).toISOString(),
    userId: 'flex_guru'
  },
  {
    id: 'c2',
    questionId: '2',
    content: 'If you know JS, go with RN. It is faster to ship.',
    createdAt: new Date(Date.now() - 160000000).toISOString(),
    userId: 'js_fan'
  }
];

export function StoreProvider({ children }: PropsWithChildren) {
  const [questions, setQuestions] = useState<Question[]>(SEED_QUESTIONS);
  const [comments, setComments] = useState<Comment[]>(SEED_COMMENTS);

  const addQuestion = (title: string, description: string, userId: string) => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      title,
      description,
      status: 'open',
      createdAt: new Date().toISOString(),
      userId,
    };
    setQuestions(prev => [newQuestion, ...prev]);
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, ...updates } : q));
  };

  const addComment = (questionId: string, content: string, userId: string) => {
    const newComment: Comment = {
      id: Date.now().toString() + Math.random().toString().slice(2, 5),
      questionId,
      content,
      createdAt: new Date().toISOString(),
      userId,
    };
    setComments(prev => [...prev, newComment]);
  };

  const updateComment = (id: string, content: string) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, content } : c));
  };

  const getQuestion = (id: string) => questions.find(q => q.id === id);

  const getCommentsForQuestion = (questionId: string) =>
    comments.filter(c => c.questionId === questionId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  return (
    <StoreContext.Provider value={{
      questions,
      comments,
      addQuestion,
      updateQuestion,
      addComment,
      updateComment,
      getQuestion,
      getCommentsForQuestion
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
