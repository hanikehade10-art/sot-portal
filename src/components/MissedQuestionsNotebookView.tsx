import React, { useMemo, useState } from 'react';
import { MissedQuestionEntry } from '../types';
import { ReadAloudBar } from './ReadAloudBar';
import {
  BookX,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Sparkles,
  Trash2,
  XCircle
} from 'lucide-react';

interface MissedQuestionsNotebookViewProps {
  missedQuestions: MissedQuestionEntry[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onOpenQuizzes: () => void;
  onOpenMockCbt: () => void;
}

export const MissedQuestionsNotebookView: React.FC<MissedQuestionsNotebookViewProps> = ({
  missedQuestions,
  onRemoveItem,
  onClearAll,
  onOpenQuizzes,
  onOpenMockCbt
}) => {
  const [courseFilter, setCourseFilter] = useState<string>('ALL');
  const [confirmClearAll, setConfirmClearAll] = useState<boolean>(false);

  const courseCodes = useMemo(() => {
    const set = new Set<string>();
    missedQuestions.forEach((item) => {
      if (item.courseCode) set.add(item.courseCode);
    });
    return Array.from(set).sort();
  }, [missedQuestions]);

  const filteredItems = useMemo(() => {
    if (courseFilter === 'ALL') return missedQuestions;
    return missedQuestions.filter((item) => item.courseCode === courseFilter);
  }, [missedQuestions, courseFilter]);

  const readAllBlocks = useMemo(() => {
    if (filteredItems.length === 0) {
      return [
        'Your Missed-Questions Notebook is empty. Take a practice quiz or Mock CBT, and any wrong or unanswered questions will automatically appear here for review.'
      ];
    }
    return filteredItems.map(
      (item, idx) =>
        `Item ${idx + 1}, ${item.courseCode} ${item.source}. Question: ${item.questionText}. Your answer: ${item.studentAnswerText}. Correct answer: ${item.correctAnswerText}. ${
          item.explanation ? `Explanation: ${item.explanation}` : ''
        }`
    );
  }, [filteredItems]);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#121C36] border border-[#24315A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FFC700] uppercase tracking-wider">
            <BookX className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Missed-Questions Notebook</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-[#E6ECFA]">
            Review &amp; Master What You Missed
          </h2>
          <p className="text-xs text-[#9AA8C7] leading-relaxed max-w-2xl">
            Every wrong or unanswered question from Quizzes and Mock CBT automatically collects here with the right answer and explanation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <ReadAloudBar
            sourceId="missed-notebook-all"
            label={filteredItems.length > 0 ? `Listen (${filteredItems.length})` : 'Listen'}
            blocks={readAllBlocks}
            showParagraphNav
          />

          {missedQuestions.length > 0 && !confirmClearAll && (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="min-h-[48px] px-3.5 rounded-xl bg-[#0A1224] border border-[#24315A] hover:border-rose-400 text-xs font-bold text-rose-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Clear Notebook</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Clear Confirmation (never uses window.confirm) */}
      {confirmClearAll && (
        <div
          role="alertdialog"
          aria-labelledby="clear-notebook-title"
          className="p-4 rounded-2xl bg-rose-950/35 border border-rose-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <p id="clear-notebook-title" className="text-xs sm:text-sm font-semibold text-rose-200">
            Clear all {missedQuestions.length} item(s) from your Missed-Questions Notebook?
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmClearAll(false)}
              className="min-h-[44px] px-3.5 rounded-xl bg-[#0A1224] border border-[#24315A] text-xs font-bold text-[#E6ECFA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onClearAll();
                setConfirmClearAll(false);
              }}
              className="min-h-[44px] px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
            >
              Yes, Clear All
            </button>
          </div>
        </div>
      )}

      {/* Course Filter Tabs */}
      {courseCodes.length > 0 && (
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter missed questions by course">
          <button
            type="button"
            role="tab"
            aria-selected={courseFilter === 'ALL'}
            onClick={() => setCourseFilter('ALL')}
            className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
              courseFilter === 'ALL'
                ? 'bg-[#2F52FF] border-[#60A5FA] text-white'
                : 'bg-[#121C36] border-[#24315A] text-[#9AA8C7] hover:text-white'
            }`}
          >
            All Courses ({missedQuestions.length})
          </button>
          {courseCodes.map((code) => {
            const count = missedQuestions.filter((m) => m.courseCode === code).length;
            return (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={courseFilter === code}
                onClick={() => setCourseFilter(code)}
                className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  courseFilter === code
                    ? 'bg-[#FFC700] border-[#FFC700] text-[#0A1224]'
                    : 'bg-[#121C36] border-[#24315A] text-[#9AA8C7] hover:text-white'
                }`}
              >
                {code} ({count})
              </button>
            );
          })}
        </div>
      )}

      {/* Empty State vs List */}
      {filteredItems.length === 0 ? (
        <div className="p-6 sm:p-10 rounded-2xl bg-[#121C36] border border-[#24315A] text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0A1224] border border-[#24315A] text-[#FFC700] flex items-center justify-center mx-auto">
            <BookX className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="font-heading font-bold text-base text-[#E6ECFA]">
              No Missed Questions Yet
            </h3>
            <p className="text-xs text-[#9AA8C7] leading-relaxed">
              Take the COM 126 sample quiz or try a timed Mock CBT. Any questions you miss or skip will show up right here for easy revision.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onOpenQuizzes}
              className="min-h-[48px] px-4 rounded-xl bg-[#FFC700] hover:bg-[#ffd233] text-[#0A1224] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span>Practice Quiz</span>
            </button>
            <button
              type="button"
              onClick={onOpenMockCbt}
              className="min-h-[48px] px-4 rounded-xl bg-[#2F52FF] hover:bg-[#2545df] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>Open Mock CBT</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((entry, idx) => (
            <article
              key={entry.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#121C36] border border-[#24315A] space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0A1224] border border-[#24315A] text-[#FFC700] font-bold">
                    {entry.courseCode}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#2F52FF]/15 border border-[#2F52FF]/40 text-[#93C5FD] font-semibold">
                    {entry.source}
                  </span>
                  <span className="text-[#9AA8C7]">{entry.quizTitle}</span>
                </div>

                <div className="flex items-center gap-2">
                  <ReadAloudBar
                    sourceId={`missed-item-${entry.id}`}
                    label="Listen"
                    compact
                    blocks={[
                      `Question: ${entry.questionText}. Your answer: ${entry.studentAnswerText}. Correct answer: ${entry.correctAnswerText}. ${
                        entry.explanation ? `Explanation: ${entry.explanation}` : ''
                      }`
                    ]}
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveItem(entry.id)}
                    aria-label={`Mark missed question ${idx + 1} as reviewed and remove`}
                    className="min-h-[40px] px-3 rounded-xl bg-[#0A1224] border border-[#24315A] hover:border-emerald-400 text-xs font-bold text-emerald-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Got It</span>
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-base font-bold text-[#E6ECFA] leading-relaxed">
                {idx + 1}. {entry.questionText}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-bold text-rose-300 uppercase tracking-wider text-[10px]">
                      Your Answer
                    </div>
                    <div className="text-rose-100 font-medium mt-0.5">{entry.studentAnswerText}</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-bold text-emerald-300 uppercase tracking-wider text-[10px]">
                      Correct Answer
                    </div>
                    <div className="text-emerald-100 font-semibold mt-0.5">{entry.correctAnswerText}</div>
                  </div>
                </div>
              </div>

              {entry.explanation && (
                <div className="p-3 rounded-xl bg-[#0A1224] border border-[#24315A] text-xs text-[#9AA8C7] leading-relaxed flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#FFC700]">Explanation: </strong>
                    <span className="text-[#E6ECFA]">{entry.explanation}</span>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
