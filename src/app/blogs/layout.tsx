import StudioMenu from '@/components/studio-home/studio-menu';
import JournalEnding from './journal-ending';
import s from './blogs.module.css';

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className={s.blog}>
    <div className={s.header}><StudioMenu /></div>
    {children}
    <JournalEnding />
  </div>;
}
