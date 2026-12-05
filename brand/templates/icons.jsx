/**
 * Promptuary icon wrapper over IconPark (@icon-park/react, Apache-2.0).
 * Components import icons from here, never from the library, so every app
 * draws icons the same way and the library can be swapped in one file.
 *
 *   npm i @icon-park/react
 *   import { Search, Settings } from '@/icons'
 *
 * Size picks the style: 16px and larger are multi-colour; smaller icons are
 * two-tone on light themes and filled on dark ones (set IconStyleContext from
 * the theme). The colour slots map to tokens in brand/tokens/promptuary.css.
 */
import { createContext, createElement, useContext } from 'react'
import {
  Search as ParkSearch,
  SettingTwo as ParkSettings,
  Plus as ParkPlus,
  Close as ParkClose,
  Delete as ParkDelete,
  Edit as ParkEdit,
  Copy as ParkCopy,
  Download as ParkDownload,
  Upload as ParkUpload,
  Share as ParkShare,
  Sun as ParkSun,
  Moon as ParkMoon,
  Help as ParkHelp,
  More as ParkMore,
  Down as ParkChevronDown,
  Right as ParkChevronRight,
  Check as ParkCheck,
  Undo as ParkUndo,
  Redo as ParkRedo,
  Magic as ParkSparkles,
  FileText as ParkFile,
  FolderClose as ParkFolder,
  Star as ParkStar,
  Lightning as ParkZap,
  ChartHistogram as ParkChart,
  Mail as ParkMail,
  Github as ParkGithub,
  Lock as ParkLock,
} from '@icon-park/react'

const SLOTS = ['#0a0b01', '#0a0b02', '#0a0b03', '#0a0b04'] // outer stroke, outer fill, inner stroke, inner fill
export const LARGE_ICON = 16
export const IconStyleContext = createContext('two-tone') // 'two-tone' on light themes, 'filled' on dark

function make(ParkIcon, name) {
  function Icon({ size = 18, strokeWidth, fill, variant, className, style, color, 'aria-hidden': ariaHidden, ...rest }) {
    const small = useContext(IconStyleContext)
    const px = Number(size) || 18
    let theme = variant ?? (px >= LARGE_ICON ? 'multi-color' : small)
    if (fill && fill !== 'none') theme = 'filled'
    return createElement(ParkIcon, {
      ...rest,
      theme,
      size: px,
      fill: SLOTS,
      strokeWidth: strokeWidth ? Number(strokeWidth) * 2 : 4,
      className: `ip ip-${theme}${className ? ` ${className}` : ''}`,
      style: color ? { ...style, color } : style,
      'aria-hidden': ariaHidden ?? true, // decorative by default; the button carries the label
    })
  }
  Icon.displayName = name
  return Icon
}

export const Search = make(ParkSearch, 'Search')
export const Settings = make(ParkSettings, 'Settings')
export const Plus = make(ParkPlus, 'Plus')
export const X = make(ParkClose, 'X')
export const Trash = make(ParkDelete, 'Trash')
export const Pencil = make(ParkEdit, 'Pencil')
export const Copy = make(ParkCopy, 'Copy')
export const Download = make(ParkDownload, 'Download')
export const Upload = make(ParkUpload, 'Upload')
export const Share = make(ParkShare, 'Share')
export const Sun = make(ParkSun, 'Sun')
export const Moon = make(ParkMoon, 'Moon')
export const Help = make(ParkHelp, 'Help')
export const More = make(ParkMore, 'More')
export const ChevronDown = make(ParkChevronDown, 'ChevronDown')
export const ChevronRight = make(ParkChevronRight, 'ChevronRight')
export const Check = make(ParkCheck, 'Check')
export const Undo = make(ParkUndo, 'Undo')
export const Redo = make(ParkRedo, 'Redo')
export const Sparkles = make(ParkSparkles, 'Sparkles') // AI actions, always
export const File = make(ParkFile, 'File')
export const Folder = make(ParkFolder, 'Folder')
export const Star = make(ParkStar, 'Star')
export const Zap = make(ParkZap, 'Zap')
export const Chart = make(ParkChart, 'Chart')
export const Mail = make(ParkMail, 'Mail')
export const Github = make(ParkGithub, 'Github')
export const Lock = make(ParkLock, 'Lock') // "private, on-device" badges
