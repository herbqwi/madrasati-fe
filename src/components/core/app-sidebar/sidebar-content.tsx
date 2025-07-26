'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BookOpen,
  Calendar,
  ChevronRight,
  ClipboardList,
  GraduationCap,
  Home,
  MessageSquare,
  Users
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  useSidebar
} from '@/components/ui/sidebar';

export function SidebarContent() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { state } = useSidebar();
  const [expandedItemId, setExpandedItemId] = useState<string | null>('home');
  const isInitialLoad = useRef(true);

  const navigationItems = [
    {
      id: 'home',
      title: t('sideBar.home'),
      icon: Home,
      href: '/'
    },
    {
      id: 'classes',
      title: t('sideBar.classes'),
      icon: BookOpen,
      items: [
        { title: t('sideBar.classesAll'), href: '/classes' },
        { title: t('sideBar.grade1A'), href: '/classes/grade-1-a' },
        { title: t('sideBar.grade2B'), href: '/classes/grade-2-b' }
      ]
    },
    {
      id: 'students',
      title: t('sideBar.students'),
      icon: Users,
      items: [
        { title: t('sideBar.allStudents'), href: '/students' },
        { title: t('sideBar.addStudent'), href: '/students/add' },
        { title: t('sideBar.studentReports'), href: '/students/reports' }
      ]
    },
    {
      id: 'assignments',
      title: t('sideBar.assignments'),
      icon: ClipboardList,
      items: [
        { title: t('sideBar.allAssignments'), href: '/assignments' },
        { title: t('sideBar.createAssignment'), href: '/assignments/create' },
        { title: t('sideBar.gradeAssignments'), href: '/assignments/grade' }
      ]
    },
    {
      id: 'grades',
      title: t('sideBar.grades'),
      icon: GraduationCap,
      items: [
        { title: t('sideBar.gradebook'), href: '/grades' },
        { title: t('sideBar.reportCards'), href: '/grades/report-cards' },
        { title: t('sideBar.gradeAnalysis'), href: '/grades/analysis' }
      ]
    },
    {
      id: 'attendance',
      title: t('sideBar.attendance'),
      icon: Calendar,
      items: [
        { title: t('sideBar.takeAttendance'), href: '/attendance' },
        { title: t('sideBar.attendanceReports'), href: '/attendance/reports' },
        { title: t('sideBar.absentStudents'), href: '/attendance/absent' }
      ]
    },
    {
      id: 'reports',
      title: t('sideBar.reports'),
      icon: BarChart3,
      items: [
        { title: t('sideBar.studentProgress'), href: '/reports/progress' },
        {
          title: t('sideBar.classPerformance'),
          href: '/reports/performance'
        },
        {
          title: t('sideBar.attendanceSummary'),
          href: '/reports/attendance'
        }
      ]
    },
    {
      id: 'communication',
      title: t('sideBar.communication'),
      icon: MessageSquare,
      items: [
        { title: t('sideBar.messages'), href: '/messages' },
        { title: t('sideBar.announcements'), href: '/announcements' },
        { title: t('sideBar.parentContact'), href: '/parent-contact' }
      ]
    }
  ];

  const activeItemId =
    navigationItems.find(
      (item) =>
        item.href === pathname ||
        item.items?.some((sub) => sub.href === pathname)
    )?.id ?? null;

  useEffect(() => {
    if (state === 'collapsed') {
      setExpandedItemId(null);
    } else {
      setExpandedItemId(activeItemId || 'classes');
    }
    setTimeout(() => {
      isInitialLoad.current = false;
    }, 100);
  }, [activeItemId, state]);

  const toggleItem = (id: string) => {
    if (state === 'collapsed') return;
    setExpandedItemId((prev) => (prev === id ? null : id));
  };

  const isItemActive = (href?: string, items?: Array<{ href: string }>) => {
    if (href) return pathname === href;
    return items?.some((sub) => pathname === sub.href) || false;
  };

  const isSubItemActive = (href: string) => pathname === href;

  return (
    <nav className="p-3">
      <SidebarMenu className="space-y-1">
        {navigationItems.map((item) => {
          const hasSubItems = !!item.items?.length;
          const isActive = isItemActive(item.href, item.items);
          const isExpanded =
            expandedItemId === item.id && state !== 'collapsed';

          // When clicking a parent, expand + navigate to its first child
          const onMainClick = () => {
            if (!hasSubItems) return;
            toggleItem(item.id);
            navigate({ to: item.items![0].href });
          };

          return (
            <SidebarMenuItem key={item.id}>
              <div className="relative">
                <div
                  onClick={onMainClick}
                  className={cn(
                    'group flex w-full cursor-pointer items-center ' +
                      'justify-between gap-x-2 rounded-lg border ' +
                      'border-transparent px-4 py-2 transition-colors ' +
                      'duration-200 ease-out',
                    isActive
                      ? 'bg-sidebar-accent !font-extrabold border-base-line ' +
                          'text-text-primary'
                      : 'hover:bg-sidebar-accent/50 text-text-secondary'
                  )}
                >
                  <item.icon
                    className="text-icons size-4.5 flex-shrink-0"
                    strokeWidth={2.1}
                  />
                  <motion.span
                    className={cn(
                      'text-sm font-[500]',
                      'min-w-0 flex-1 overflow-hidden whitespace-nowrap',
                      'mask-image-[linear-gradient(to_right,' +
                        'black_calc(100%-2rem),transparent_100%)]'
                    )}
                    animate={{
                      opacity: state === 'collapsed' ? 0 : 1,
                      width: state === 'collapsed' ? 0 : 'auto'
                    }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {item.title}
                  </motion.span>
                  {hasSubItems ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        toggleItem(item.id);
                      }}
                      className="size-5 shrink-0 cursor-pointer"
                    >
                      <ChevronRight
                        className={cn(
                          'text-text-secondary size-4 transition-transform ' +
                            'duration-300 ease-in-out',
                          isExpanded
                            ? 'ltr:rotate-90 rtl:rotate-90'
                            : 'ltr:rotate-0 rtl:rotate-180'
                        )}
                      />
                    </Button>
                  ) : (
                    <Link to={item.href!} className="absolute inset-0" />
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && hasSubItems && (
                    <motion.div
                      initial={
                        isInitialLoad.current
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: isInitialLoad.current ? 0 : 0.4,
                        ease: [0.4, 0, 0.2, 1]
                      }}
                      className="overflow-hidden"
                    >
                      <SidebarMenuSub className="mt-1">
                        <div className="flex flex-col gap-y-0.5">
                          <AnimatePresence mode="popLayout">
                            {item.items!.map((subItem, i) => {
                              const isSubActive = isSubItemActive(subItem.href);
                              return (
                                <motion.div
                                  key={subItem.href}
                                  initial={
                                    isInitialLoad.current
                                      ? false
                                      : { opacity: 0, filter: 'blur(2px)' }
                                  }
                                  animate={{
                                    opacity: 1,
                                    filter: 'blur(0px)'
                                  }}
                                  exit={{
                                    opacity: 0,
                                    filter: 'blur(2px)'
                                  }}
                                  transition={{
                                    duration: isInitialLoad.current ? 0 : 0.2,
                                    delay: isInitialLoad.current ? 0 : i * 0.03,
                                    ease: [0.25, 0.46, 0.45, 0.94]
                                  }}
                                  layout
                                >
                                  <SidebarMenuSubItem>
                                    <Link
                                      to={subItem.href}
                                      className={cn(
                                        'group flex h-8 w-full items-center ' +
                                          'gap-2 rounded-lg px-3 py-1.5 ' +
                                          'transition-colors duration-150 ease-out',
                                        isSubActive
                                          ? 'bg-sidebar-accent text-text-primary'
                                          : 'hover:bg-sidebar-accent/40 ' +
                                              'text-text-secondary'
                                      )}
                                    >
                                      <div className="size-4 flex-shrink-0" />
                                      <span
                                        className={cn(
                                          'text-sm',
                                          'min-w-0 flex-1 overflow-hidden ' +
                                            'whitespace-nowrap',
                                          'mask-image-[linear-gradient(' +
                                            'to_right,' +
                                            'black_calc(100%-2rem),' +
                                            'transparent_100%)]'
                                        )}
                                      >
                                        {subItem.title}
                                      </span>
                                    </Link>
                                  </SidebarMenuSubItem>
                                </motion.div>
                              );
                            })}
                          </AnimatePresence>
                        </div>
                      </SidebarMenuSub>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </nav>
  );
}
