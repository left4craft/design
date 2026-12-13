// The gallery loads every landscape. Each website route imports only its own.
import { join } from '@left4craft/ui/scenes/join'
import { login } from '@left4craft/ui/scenes/login'
import { vote } from '@left4craft/ui/scenes/vote'
import { festival } from '@left4craft/ui/scenes/festival'
import { ranks } from '@left4craft/ui/scenes/ranks'
import { market } from '@left4craft/ui/scenes/market'
import { checkout } from '@left4craft/ui/scenes/checkout'
import { subscription } from '@left4craft/ui/scenes/subscription'
import { delivery } from '@left4craft/ui/scenes/delivery'
import { history } from '@left4craft/ui/scenes/history'
import { moderation } from '@left4craft/ui/scenes/moderation'
import { records } from '@left4craft/ui/scenes/records'
import { report } from '@left4craft/ui/scenes/report'
import { privacy } from '@left4craft/ui/scenes/privacy'
import { terms } from '@left4craft/ui/scenes/terms'

export const pageScenes = [
  ['Join Left4Craft', join],
  ['Log in', login],
  ['Vote for Left4Craft', vote],
  ['Thanks for voting', festival],
  ['Server ranks', ranks],
  ['Lifetime ranks & cosmetics', market],
  ['Checkout', checkout],
  ['Rank subscription', subscription],
  ['Thanks for your support', delivery],
  ['Purchase history', history],
  ['Punishments', moderation],
  ['Player history', records],
  ['Ban #719', report],
  ['Privacy policy', privacy],
  ['Terms of service', terms],
] as const
