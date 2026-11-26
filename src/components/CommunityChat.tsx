import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageSquare,
  Send,
  Users,
  ShieldCheck,
  User,
  Sparkles,
} from 'lucide-react';
import { UserRole } from '../types';

export const CommunityChat: React.FC = () => {
  const { t, messages, sendMessage, currentUser, currentRole, swimmer } = useApp();

  const [activeChannel, setActiveChannel] = useState<'community' | 'coach_direct'>('community');
  const [inputText, setInputText] = useState('');

  const filteredMessages = messages.filter((m) => {
    if (activeChannel === 'community') return m.channel === 'community';
    return m.channel === 'coach_direct';
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendMessage(inputText.trim(), activeChannel, swimmer.id);
    setInputText('');
  };

  const roleBadgeStyles: Record<UserRole, string> = {
    coach: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
    admin: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    student: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t.chat.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Общайтесь с единомышленниками, получайте рекомендации от тренеров и делитесь успехами на дорожках
        </p>
      </div>

      {/* Main Chat Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col h-[600px] overflow-hidden">
        {/* Channel Switcher Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-2 gap-2">
          <button
            onClick={() => setActiveChannel('community')}
            className={`flex-1 py-2.5 px-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeChannel === 'community'
                ? 'bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{t.chat.communityTab}</span>
          </button>

          <button
            onClick={() => setActiveChannel('coach_direct')}
            className={`flex-1 py-2.5 px-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeChannel === 'coach_direct'
                ? 'bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-cyan-500" />
            <span>{t.chat.directTab} (Обратная связь)</span>
          </button>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {filteredMessages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 max-w-xl ${
                  isMe ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {msg.senderName.charAt(0)}
                </div>

                <div>
                  <div
                    className={`flex items-center gap-2 mb-1 ${
                      isMe ? 'justify-end' : ''
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {msg.senderName}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.2 rounded-full ${roleBadgeStyles[msg.senderRole]}`}
                    >
                      {msg.senderRole === 'coach'
                        ? 'Тренер'
                        : msg.senderRole === 'admin'
                        ? 'Админ'
                        : 'Ученик'}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isMe
                        ? 'bg-cyan-600 text-white rounded-tr-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              activeChannel === 'community'
                ? 'Написать в общий чат школы...'
                : 'Задать вопрос тренеру или обсудить домашнее задание...'
            }
            className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          <button
            type="submit"
            className="p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md shadow-cyan-600/20 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.chat.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
