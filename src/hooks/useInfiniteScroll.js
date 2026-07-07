import { useEffect } from 'react';

export default function useInfiniteScroll({ containerRef, onLoadMore }) {
  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;
    const onScroll = () => {
      if (el.scrollHeight - el.scrollTop === el.clientHeight) {
        onLoadMore && onLoadMore();
      }
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, [containerRef, onLoadMore]);
}
