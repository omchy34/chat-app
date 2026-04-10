import React, { useState } from 'react'

type Chat = {
  id: string
  name: string
  lastMessage: string
  time: string
  unread?: number
  avatar: string
  online?: boolean
}

const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    lastMessage: 'Hey, are you free tonight?',
    time: '2m',
    unread: 3,
    avatar: 'AJ',
    online: true,
  },
  {
    id: '2',
    name: 'Design Team',
    lastMessage: 'Shared a new Figma file',
    time: '14m',
    unread: 1,
    avatar: 'DT',
    online: false,
  },
  {
    id: '3',
    name: 'Marcus Lee',
    lastMessage: 'The PR looks good to merge',
    time: '1h',
    avatar: 'ML',
    online: true,
  },
  {
    id: '4',
    name: 'Sarah Kim',
    lastMessage: 'Can you review this doc?',
    time: '3h',
    avatar: 'SK',
    online: false,
  },
  {
    id: '5',
    name: 'Product Updates',
    lastMessage: 'v2.4.1 has been released 🚀',
    time: 'Yesterday',
    avatar: 'PU',
    online: false,
  },
  {
    id: '6',
    name: 'David Chen',
    lastMessage: 'Thanks for the help earlier!',
    time: 'Yesterday',
    avatar: 'DC',
    online: false,
  },
  {
    id: '7',
    name: 'Engineering',
    lastMessage: 'Standup in 10 minutes',
    time: 'Mon',
    avatar: 'EN',
    online: false,
  },
]

// Hue map for avatar colors (deterministic by initials)
const avatarColors: Record<string, string> = {
  AJ: '#7c3aed',
  DT: '#0891b2',
  ML: '#059669',
  SK: '#db2777',
  PU: '#d97706',
  DC: '#4f46e5',
  EN: '#be123c',
}

type SidebarProps = {
  activeChatId?: string
  onSelectChat?: (chat: Chat) => void
  collapsed?: boolean
}

const Sidebar: React.FC<SidebarProps> = ({
  activeChatId,
  onSelectChat,
  collapsed = false,
}) => {
  const [search, setSearch] = useState('')
  const [activeId, setActiveId] = useState(activeChatId ?? '1')

  const filtered = mockChats.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (chat: Chat) => {
    setActiveId(chat.id)
    onSelectChat?.(chat)
  }

  return (
    <aside
      className={`flex flex-col bg-[#0e0e10] border-r border-white/[0.07] transition-all duration-300 ${
        collapsed ? 'w-[64px]' : 'w-[280px]'
      } h-full`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-5 pb-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-violet-500 flex items-center justify-center flex-shrink-0">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 3.5C2 2.67 2.67 2 3.5 2h4C8.33 2 9 2.67 9 3.5v2C9 6.33 8.33 7 7.5 7H6l-2 2V7h-.5C2.67 7 2 6.33 2 5.5v-2Z"
                  fill="white"
                  fillOpacity="0.9"
                />
                <path
                  d="M7 8.5C7 7.67 7.67 7 8.5 7h4C13.33 7 14 7.67 14 8.5v2c0 .83-.67 1.5-1.5 1.5H12l-2 2v-2h-.5C8.67 14 8 13.33 8 12.5V8.5Z"
                  fill="white"
                  fillOpacity="0.5"
                />
              </svg>
            </div>
            <span className="text-white font-semibold text-sm tracking-tight">Vibe</span>
          </div>
        )}
        {collapsed && (
          <div className="w-7 h-7 rounded-lg bg-violet-500 flex items-center justify-center mx-auto">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 3.5C2 2.67 2.67 2 3.5 2h4C8.33 2 9 2.67 9 3.5v2C9 6.33 8.33 7 7.5 7H6l-2 2V7h-.5C2.67 7 2 6.33 2 5.5v-2Z"
                fill="white"
                fillOpacity="0.9"
              />
              <path
                d="M7 8.5C7 7.67 7.67 7 8.5 7h4C13.33 7 14 7.67 14 8.5v2c0 .83-.67 1.5-1.5 1.5H12l-2 2v-2h-.5C8.67 14 8 13.33 8 12.5V8.5Z"
                fill="white"
                fillOpacity="0.5"
              />
            </svg>
          </div>
        )}
        {!collapsed && (
          <button className="w-7 h-7 rounded-lg bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] flex items-center justify-center transition-colors">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 3v10M3 8h10"
                stroke="white"
                strokeOpacity="0.6"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-3 mb-3">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
            >
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats…"
              className="w-full bg-white/[0.05] border border-white/[0.08] focus:border-violet-500/60 outline-none rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-white/20 transition-colors"
            />
          </div>
        </div>
      )}

      {/* Section label */}
      {!collapsed && (
        <p className="px-4 mb-2 text-[10px] font-semibold uppercase tracking-widest text-white/20">
          Messages
        </p>
      )}

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-2 space-y-0.5">
        {filtered.length === 0 ? (
          <p className="text-center text-white/20 text-xs mt-8">No chats found</p>
        ) : (
          filtered.map((chat) => {
            const isActive = chat.id === activeId
            const color = avatarColors[chat.avatar] ?? '#7c3aed'

            return (
              <button
                key={chat.id}
                onClick={() => handleSelect(chat)}
                className={`w-full flex items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-all group
                  ${isActive
                    ? 'bg-violet-500/10 border border-violet-500/20'
                    : 'hover:bg-white/[0.04] border border-transparent'
                  }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-semibold text-white"
                    style={{ backgroundColor: color + '33', border: `1.5px solid ${color}55` }}
                  >
                    <span style={{ color }}>{chat.avatar}</span>
                  </div>
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-[2px] border-[#0e0e10]" />
                  )}
                </div>

                {/* Text */}
                {!collapsed && (
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span
                        className={`text-sm font-medium truncate ${
                          isActive ? 'text-white' : 'text-white/75'
                        }`}
                      >
                        {chat.name}
                      </span>
                      <span className="text-[10px] text-white/25 ml-2 flex-shrink-0">{chat.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/30 truncate">{chat.lastMessage}</span>
                      {chat.unread && (
                        <span className="ml-2 flex-shrink-0 w-4 h-4 rounded-full bg-violet-500 text-white text-[9px] font-bold flex items-center justify-center">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </button>
            )
          })
        )}
      </div>

      {/* Footer */}
      <div className={`border-t border-white/[0.07] p-3 flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
        <div className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-semibold text-violet-400">ME</span>
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white/70 truncate">you@example.com</p>
            <p className="text-[10px] text-white/25">Online</p>
          </div>
        )}
        {!collapsed && (
          <button className="w-6 h-6 flex items-center justify-center text-white/25 hover:text-white/60 transition-colors">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="4" r="1.2" fill="currentColor" />
              <circle cx="8" cy="8" r="1.2" fill="currentColor" />
              <circle cx="8" cy="12" r="1.2" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>
    </aside>
  )
}

export default Sidebar