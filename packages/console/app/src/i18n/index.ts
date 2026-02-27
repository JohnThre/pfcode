import type { Locale } from "~/lib/language"
import { dict as en } from "~/i18n/en"
import { dict as zht } from "~/i18n/zht"
import { dict as de } from "~/i18n/de"
import { dict as ja } from "~/i18n/ja"

export type Key = keyof typeof en
export type Dict = Record<Key, string>

const base = en satisfies Dict

export function i18n(locale: Locale): Dict {
  if (locale === "en") return base
  if (locale === "zht") return { ...base, ...zht }
  if (locale === "de") return { ...base, ...de }
  return { ...base, ...ja }
}
