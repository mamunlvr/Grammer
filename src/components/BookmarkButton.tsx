import { Star } from 'lucide-react';
import { type BookmarkItem, useBookmarks } from '../utils/bookmarkStore';

export type BookmarkInput = Omit<BookmarkItem, 'code' | 'title'> & {
  code?: string;
  ruleCode?: string;
  title?: string;
  ruleTitle?: string;
};

interface BookmarkButtonProps {
  item: BookmarkInput;
  className?: string;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export function BookmarkButton({
  item,
  className = '',
  size = 'sm',
  showLabel = false,
}: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(item.id);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const itemToSave: BookmarkItem = {
      ...item,
      code: item.code || item.ruleCode || '',
      title: item.title || item.ruleTitle || item.ruleCode || '',
      dateAdded: item.dateAdded || Date.now(),
    };
    toggleBookmark(itemToSave);
  };

  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-4.5 h-4.5';

  return (
    <button
      type="button"
      onClick={handleClick}
      title={bookmarked ? 'পছন্দের তালিকা থেকে বাদ দিন' : 'পছন্দের তালিকায় সংরক্ষণ করুন'}
      aria-label={bookmarked ? 'সংরক্ষিত থেকে সরান' : 'পছন্দের তালিকায় সংরক্ষণ'}
      className={`inline-flex items-center gap-1.5 transition-all cursor-pointer rounded-md select-none ${
        size === 'sm' ? 'p-1 text-[13px]' : 'px-2 py-1 text-[13.5px]'
      } ${
        bookmarked
          ? 'text-[#D97706] bg-[#FEF3C7]/80 hover:bg-[#FDE68A] dark:bg-[#78350F]/40 dark:text-[#FBBF24] dark:hover:bg-[#78350F]/70'
          : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#1E293B]'
      } ${className}`}
    >
      <Star
        className={`${iconSize} transition-transform ${
          bookmarked ? 'fill-[#F59E0B] stroke-[#D97706] scale-105' : 'stroke-current'
        }`}
      />
      {showLabel ? (
        <span className="font-medium whitespace-nowrap">
          {bookmarked ? 'সংরক্ষিত' : 'সংরক্ষণ করুন'}
        </span>
      ) : null}
    </button>
  );
}
