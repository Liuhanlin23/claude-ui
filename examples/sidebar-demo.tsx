// Sidebar 用法示例 —— 不属于组件库本体，不参与打包，仅供预览与开发调试。
import * as React from 'react'
import { MessageSquare, Layers, Code2, Briefcase, Palette, FlaskConical } from 'lucide-react'
import {
  Sidebar,
  SidebarHeader,
  SidebarBody,
  SidebarAction,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarFooter,
} from '@/components/ui'

/** 小药丸 badge(用于 disabled 项) */
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border-[0.5px] border-border-300 px-2 py-0.5 text-[11px] font-medium text-accent-100">
      {children}
    </span>
  )
}

/** 可交互的示例 Sidebar，用于预览/开发调试。 */
export default function SidebarDemo({ defaultCollapsed = false }: { defaultCollapsed?: boolean }) {
  const [active, setActive] = React.useState('选项一')
  const navItems = [
    { id: '选项一', icon: <MessageSquare className="size-[18px]" strokeWidth={2} /> },
    { id: '选项二', icon: <Layers className="size-[18px]" strokeWidth={2} /> },
    { id: '选项四', icon: <Briefcase className="size-[18px]" strokeWidth={2} /> },
  ]
  return (
    <Sidebar defaultCollapsed={defaultCollapsed}>
      <SidebarHeader />
      <SidebarBody>
        <SidebarAction>新建</SidebarAction>
        <SidebarGroup>
          <SidebarItem
            icon={navItems[0].icon}
            active={active === '选项一'}
            onClick={() => setActive('选项一')}
          >
            选项一
          </SidebarItem>
          <SidebarItem
            icon={navItems[1].icon}
            active={active === '选项二'}
            onClick={() => setActive('选项二')}
          >
            选项二
          </SidebarItem>
          <SidebarItem icon={<Code2 className="size-[18px]" strokeWidth={2} />} disabled badge={<Pill>升级</Pill>}>
            选项三
          </SidebarItem>
          <SidebarItem
            icon={navItems[2].icon}
            active={active === '选项四'}
            onClick={() => setActive('选项四')}
          >
            选项四
          </SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="分组">
          <SidebarItem
            icon={<Palette className="size-[18px]" strokeWidth={2} />}
            active={active === '子项一'}
            onClick={() => setActive('子项一')}
            action={<FlaskConical className="size-4" strokeWidth={2} />}
          >
            子项一
          </SidebarItem>
        </SidebarGroup>
        <SidebarEmpty>这里暂时没有内容</SidebarEmpty>
      </SidebarBody>
      <SidebarFooter name="预览用户" caption="免费版" initials="预" />
    </Sidebar>
  )
}
