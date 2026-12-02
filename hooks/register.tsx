import type { Hook, Register, ThemeSetArgs, ThemeSound, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { CA_KOI, SON_THUY, VU_TRU } from './scenes'
import { DAO_VIEN } from './scene-daovien'

// Ba giao diện, cùng một kiểu "khung thông tin": tin nhắn nằm trong thẻ có viền cho dễ đọc.
// Đổi bằng /giaodien daovien | sonthuy | vutru | koi | off. Lựa chọn được nhớ cho các phiên sau.

type LookId = 'daovien' | 'sonthuy' | 'vutru' | 'koi'

const SCENES: Record<LookId, string> = { daovien: DAO_VIEN, sonthuy: SON_THUY, vutru: VU_TRU, koi: CA_KOI }

// ---------------------------------------------------------------- Đào Viên (thung lũng hoa đào)
const daoVien = makeColors({
  label: 'Đào Viên',
  roles: { accent: '#d9577a', danger: '#c8372d', success: '#2f8f7a', warning: '#c98f2a', pro: '#5f78c9' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8e8de', 'surface-1': '#fcf1ea', 'surface-2': '#fff8f3',
        'text-primary': '#2a1a1c', 'text-secondary': '#4e3a3c', 'text-muted': '#6b5557',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1622', 'surface-1': '#121d2b', 'surface-2': '#172434', 'surface-3': '#1c2b3d',
        'text-primary': '#f6ece6', 'text-secondary': '#d6cbc6', 'text-muted': '#aea3a0',
      },
    },
  },
})

// ---------------------------------------------------------------- Sơn Thủy (tu tiên)
const sonThuy = makeColors({
  label: 'Sơn Thủy',
  roles: { accent: '#0f8a7a', danger: '#c8372d', success: '#3f8f3a', warning: '#c9971a', pro: '#7a4fc9' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ece4d0', 'surface-1': '#f3ecdb', 'surface-2': '#f8f3e6',
        'text-primary': '#1d1a16', 'text-secondary': '#463f35', 'text-muted': '#615747',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f1416', 'surface-1': '#151c1f', 'surface-2': '#1b2427', 'surface-3': '#212b2f',
        'text-primary': '#efe9da', 'text-secondary': '#cdc6b4', 'text-muted': '#a8a190',
      },
    },
  },
})

// ---------------------------------------------------------------- Vũ Trụ (chỉ chế độ tối)
const vuTru = makeColors({
  label: 'Vũ Trụ',
  only: 'dark',
  roles: { accent: '#4cc9f0', danger: '#ff5d73', success: '#3ddc97', warning: '#f2c46b', pro: '#9fb4c8' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#08080a', 'surface-1': '#0f0f12', 'surface-2': '#141417', 'surface-3': '#19191d',
        'text-primary': '#f2f2f0', 'text-secondary': '#cfcfcb', 'text-muted': '#a9a9a4',
      },
    },
  },
})

// ---------------------------------------------------------------- Hồ Cá Koi
const caKoi = makeColors({
  label: 'Hồ Cá Koi',
  roles: { accent: '#e8612c', danger: '#c62f3a', success: '#3f9a5a', warning: '#d9a21b', pro: '#2f7fb8' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e2efea', 'surface-1': '#ebf5f1', 'surface-2': '#f4faf7',
        'text-primary': '#13231f', 'text-secondary': '#34483f', 'text-muted': '#4f6258',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a1519', 'surface-1': '#0f1d22', 'surface-2': '#14262c', 'surface-3': '#192d34',
        'text-primary': '#e6f3ef', 'text-secondary': '#c3d6cf', 'text-muted': '#9db3ab',
      },
    },
  },
})

// ---------------------------------------------------------------- Khung thông tin
type Border = 'border-accent' | 'border-pro' | 'border-warning' | 'border-success'

function blocks(user: Border, reply: Border, tool: Border, glow: `#${string}`, font: 'serif' | 'sans'): ThemeStyle {
  return {
    Text: { fontFamily: [font], fontSize: 16, lineHeight: 26 },
    Heading: { fontFamily: [font], fontWeight: 'bold', color: 'text-accent', letterSpacing: 0.5 },
    UserMessage: {
      backgroundColor: 'surface-1', borderColor: user, borderWidth: 2, radius: [18, 18, 4, 18],
      paddingX: 16, paddingY: 12, shadow: { x: 0, y: 3, blur: 12, color: glow },
    },
    AssistantMessage: {
      backgroundColor: 'surface-2', borderColor: reply, borderWidth: 1, radius: 14,
      paddingX: 18, paddingY: 14, shadow: { x: 0, y: 2, blur: 12, color: '#00000026' },
    },
    ToolUse: {
      color: 'text-secondary', fontFamily: [font], backgroundColor: 'surface-2',
      borderColor: tool, borderWidth: 1, radius: 10, paddingX: 10, paddingY: 4,
    },
  }
}

// Bo tròn hẳn: bong bóng gần như hình oval, công cụ dạng viên thuốc.
function ovalBlocks(user: Border, reply: Border, tool: Border, glow: `#${string}`): ThemeStyle {
  return {
    Text: { fontFamily: ['sans'], fontSize: 16, lineHeight: 26 },
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', color: 'text-accent', letterSpacing: 0.5 },
    UserMessage: {
      backgroundColor: 'surface-1', borderColor: user, borderWidth: 2, radius: [28, 28, 8, 28],
      paddingX: 22, paddingY: 14, shadow: { x: 0, y: 6, blur: 22, color: glow },
    },
    AssistantMessage: {
      backgroundColor: 'surface-2', borderColor: reply, borderWidth: 1, radius: 28,
      paddingX: 24, paddingY: 18, shadow: { x: 0, y: 6, blur: 24, color: '#00000022' },
    },
    ToolUse: {
      color: 'text-secondary', fontFamily: ['sans'], backgroundColor: 'surface-1',
      borderColor: tool, borderWidth: 1, radius: 64, paddingX: 14, paddingY: 4,
    },
  }
}

// ---------------------------------------------------------------- Âm thanh (chỉ phát khi bấm loa)
const CUES: ThemeSound['cues'] = {
  send: { layers: [{ wave: 'bell', notes: ['A5'], gain: 0.25, release: 0.8 }] },
  done: { layers: [{ wave: 'bell', notes: ['D5', 'G5', 'A5'], step: 0.12, gain: 0.3, release: 1.5 }], reverb: 0.4 },
  ask: { layers: [{ wave: 'bell', notes: ['E5', 'E5'], step: 0.18, gain: 0.3, release: 0.6 }] },
  error: { layers: [{ wave: 'triangle', notes: ['D4', 'A3'], step: 0.15, gain: 0.25, release: 0.5 }] },
}

const SOUNDS: Record<LookId, ThemeSound> = {
  // gió nhẹ qua rừng đào, đàn tranh ngũ cung thưa
  daovien: {
    ambience: {
      layers: [
        { wave: 'pink', drone: true, gain: 0.1, filter: { type: 'lowpass', hz: 600, to: 1000 } },
        { wave: 'bell', notes: ['G5', 'A5', 'C6', 'D6', 'E6'], scatter: 0.08, gain: 0.1, release: 2.5 },
      ],
      reverb: 0.55,
    },
    cues: CUES,
  },
  // gió núi, chuông ngũ cung thưa
  sonthuy: {
    ambience: {
      layers: [
        { wave: 'pink', drone: true, gain: 0.12, filter: { type: 'lowpass', hz: 500, to: 900 } },
        { wave: 'bell', notes: ['D5', 'E5', 'G5', 'A5', 'C6'], scatter: 0.06, gain: 0.12, release: 3 },
      ],
      reverb: 0.5,
    },
    cues: CUES,
  },
  // tiếng ù trầm của không gian, thỉnh thoảng một nốt sáng lấp lánh
  vutru: {
    ambience: {
      layers: [
        { wave: 'sine', notes: ['A2', 'E3'], drone: true, gain: 0.08, tremolo: { hz: 0.08, depth: 0.4 } },
        { wave: 'sine', notes: ['E6', 'B6', 'F#6'], scatter: 0.05, gain: 0.08, release: 3.5 },
      ],
      reverb: 0.7,
    },
    cues: CUES,
  },
  // nước chảy nhẹ và giọt nước
  koi: {
    ambience: {
      layers: [
        { wave: 'brown', drone: true, gain: 0.14, filter: { type: 'lowpass', hz: 700, to: 1100 } },
        { wave: 'sine', notes: ['C6', 'E6', 'G6'], scatter: 0.12, gain: 0.07, release: 0.4 },
      ],
      reverb: 0.4,
    },
    cues: CUES,
  },
}

type Look = { name: string; base: ThemeSetArgs; style: ThemeStyle; problems: string[] }

const LOOKS: Record<LookId, Look> = {
  daovien: {
    name: 'Đào Viên',
    base: { colors: daoVien.theme, backdrop: { scene: 'daovien', glass: { blur: 16, opacity: 0.68 } } },
    style: ovalBlocks('border-accent', 'border-warning', 'border-success', '#d9577a33'),
    problems: daoVien.problems,
  },
  sonthuy: {
    name: 'Sơn Thủy',
    base: { colors: sonThuy.theme, backdrop: { scene: 'sonthuy', glass: { blur: 18, opacity: 0.72 } } },
    style: blocks('border-accent', 'border-warning', 'border-pro', '#0f8a7a33', 'serif'),
    problems: sonThuy.problems,
  },
  vutru: {
    name: 'Vũ Trụ',
    base: { colors: vuTru.theme, overrideColorScheme: 'dark', backdrop: { scene: 'vutru', glass: { blur: 20, opacity: 0.72, tint: '#050506' } } },
    style: blocks('border-accent', 'border-warning', 'border-accent', '#4cc9f033', 'sans'),
    problems: vuTru.problems,
  },
  koi: {
    name: 'Hồ Cá Koi',
    base: { colors: caKoi.theme, backdrop: { scene: 'koi', glass: { blur: 14, opacity: 0.66 } } },
    style: blocks('border-accent', 'border-success', 'border-pro', '#e8612c33', 'serif'),
    problems: caKoi.problems,
  },
}

const ALIASES: Record<string, LookId | 'off'> = {
  daovien: 'daovien', 'dao-vien': 'daovien', dao: 'daovien', hoadao: 'daovien', 'hoa-dao': 'daovien',
  sonthuy: 'sonthuy', 'son-thuy': 'sonthuy', tutien: 'sonthuy', 'tu-tien': 'sonthuy', nui: 'sonthuy',
  vutru: 'vutru', 'vu-tru': 'vutru', space: 'vutru', sao: 'vutru',
  koi: 'koi', cakoi: 'koi', 'ca-koi': 'koi', ca: 'koi', ho: 'koi',
  off: 'off', tat: 'off',
}

const KEY = 'look'
// Cảnh nền riêng cho điện thoại: một giao diện, hoặc 'theo' (giống máy tính). Chưa đặt thì là Sơn Thủy.
const MOBILE_KEY = 'mobile'
const MOBILE_DEFAULT: LookId = 'sonthuy'

const ALT: Record<LookId, string> = {
  daovien: 'Thung lũng hoa đào lúc bình minh, núi xanh, hạc bay và cánh hoa rơi',
  vutru: 'Trời đêm đen, dải Ngân Hà và sao băng',
  koi: 'Cá koi bơi quanh hồ giữa những lá sen',
  sonthuy: 'Núi mây thủy mặc, trăng và đốm linh khí bay lên',
}

const isLook = (v: unknown): v is LookId => v === 'daovien' || v === 'sonthuy' || v === 'vutru' || v === 'koi'

// Đặt một giao diện, kèm khung và âm thanh; bản app cũ không nhận thì đặt lại phần màu và nền.
type Dollar = Parameters<Hook<'session.start'>>[0]

async function apply($: Dollar, id: LookId): Promise<string> {
  const look = LOOKS[id]
  const unpainted = look.problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }

  let set
  try {
    set = await $.theme.set({ ...look.base, style: look.style, sound: SOUNDS[id] })
  } catch (error) {
    $.ui.log(`giao-dien: ${String(error)}`)
    set = await $.theme.set(look.base)
  }

  if (!set.isDrawn) {
    $.ui.status(set.reason)
  }

  return look.name
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'giaodien',
      description: 'Đổi giao diện: daovien, sonthuy, vutru, koi, off; hoặc dienthoai <giao diện> cho điện thoại',
      argumentHint: 'daovien | sonthuy | vutru | koi | off | dienthoai <...>',
    })

    const saved = await $.store.get(KEY)

    if (saved !== 'off') {
      await apply($, isLook(saved) ? saved : 'sonthuy')
    }

    return next(e)
  })

  on('command.run', { command: 'giaodien' }, async ($, e) => {
    const words = e.args.trim().toLowerCase().split(/\s+/).filter(Boolean)

    // /giaodien dienthoai <giao diện | theo>: cảnh nền riêng khi xem trên app điện thoại
    if (words[0] === 'dienthoai' || words[0] === 'phone' || words[0] === 'dt') {
      const target = words.slice(1).join('')
      const which = target === 'theo' || target === 'maytinh' ? 'theo' : ALIASES[target]

      if (which === undefined || which === 'off') {
        return { text: 'Dùng: /giaodien dienthoai daovien | sonthuy | vutru | koi | theo (theo = giống máy tính).' }
      }

      await $.store.set(MOBILE_KEY, which)
      const main = await $.store.get(KEY)

      if (main !== 'off') {
        await apply($, isLook(main) ? main : 'sonthuy')
      }

      return { text: which === 'theo' ? 'Điện thoại giờ hiện cảnh nền giống máy tính.' : `Điện thoại giờ hiện cảnh nền ${LOOKS[which].name}.` }
    }

    const pick = ALIASES[words.join('')]

    if (pick === undefined) {
      const current = await $.store.get(KEY)
      const now = current === 'off' ? 'tắt' : LOOKS[isLook(current) ? current : 'sonthuy'].name
      const mobile = await $.store.get(MOBILE_KEY)
      const phone = mobile === 'theo' ? 'giống máy tính' : LOOKS[isLook(mobile) ? mobile : MOBILE_DEFAULT].name
      const surfaces = await $.session.surfaces()

      return {
        text: [
          `Giao diện hiện tại: ${now}. Cảnh nền trên điện thoại: ${phone}.`,
          `Thiết bị đang nối vào phiên: ${surfaces.length ? surfaces.join(', ') : '(không có)'}`,
          'Chọn một:',
          '  /giaodien daovien : Đào Viên, hoa đào, núi xanh, hạc bay, khung bo tròn (sáng và tối)',
          '  /giaodien sonthuy : Sơn Thủy, núi mây tu tiên (sáng và tối)',
          '  /giaodien vutru   : Vũ Trụ, đêm đen, Ngân Hà, sao băng (tối)',
          '  /giaodien koi     : Hồ Cá Koi, cá bơi quanh lá sen (sáng và tối)',
          '  /giaodien off     : tắt, trả lại giao diện gốc',
          '  /giaodien dienthoai <daovien|sonthuy|vutru|koi|theo> : cảnh nền riêng cho điện thoại',
        ].join('\n'),
      }
    }

    await $.store.set(KEY, pick)

    if (pick === 'off') {
      await $.theme.clear()

      return { text: 'Đã tắt giao diện. Gõ /giaodien để bật lại.' }
    }

    const name = await apply($, pick)

    return { text: `Đã chuyển sang giao diện ${name}.` }
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const main = e.props.scene

    if (!isLook(main)) {
      return next(e)
    }

    // Trên điện thoại: cảnh nền riêng (mặc định Sơn Thủy), trừ khi đặt 'theo'
    let scene: LookId = main
    if (e.surface === 'mobile') {
      const mobile = await $.store.get(MOBILE_KEY)
      scene = mobile === 'theo' ? main : isLook(mobile) ? mobile : MOBILE_DEFAULT
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENES[scene]} alt={ALT[scene]} isInteractive />
  })
}
