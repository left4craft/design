import { useState } from 'react'
import {
  AccountBar,
  Button,
  ButtonLink,
  Cart,
  PurchaseHistory,
  ElapsedTime,
  Feedback,
  LoginForm,
  Modal,
  PageTitle,
  Panel,
  ProductCard,
  RecipientForm,
  SegmentedControl,
  Callout,
  type CartItem,
} from '@left4craft/ui'
import { ShoppingBag, ShoppingCart } from 'lucide-react'
import { FaDiscord } from 'react-icons/fa'
import gem from '@left4craft/ui/assets/creative.png'
import lantern from '@left4craft/ui/assets/lantern.png'
import island from '@left4craft/ui/assets/islet.png'
import face from '../art/eartharoid.png'
const money = (n: number) => '$' + (n / 100).toFixed(2)
const products = [
  {
    name: 'Cosmetic coins',
    id: 'coins',
    unitAmount: 299,
    art: gem,
    description: '500 coins to spend on in-game cosmetics.',
  },
  {
    name: 'Mystery keys',
    id: 'keys',
    unitAmount: 499,
    art: lantern,
    description: 'Open five cosmetic crates in the hub.',
  },
  {
    name: 'Lifetime rank',
    id: 'rank',
    unitAmount: 2499,
    art: island,
    max: 1,
    description: 'Keep your extra homes and plots permanently.',
  },
]
const plans = [
  { name: 'User+', id: 'user', unitAmount: 149, art: gem, perks: ['4 Survival homes', '4 Creative plots'] },
  {
    name: 'Donor',
    id: 'donor',
    unitAmount: 299,
    art: lantern,
    perks: ['6 Survival homes', '6 Creative plots'],
  },
  {
    name: 'Patron',
    id: 'patron',
    unitAmount: 499,
    art: island,
    perks: ['8 Survival homes', '8 Creative plots'],
  },
]

export function Login() {
  const [state, set] = useState('')
  return (
    <section className="narrow stack">
      <PageTitle eyebrow="Player account">Log in</PageTitle>
      <Panel>
        {state ? (
          <Feedback state="success" title={state}>
            <p>No message or account request was sent.</p>
            <Button onClick={() => set('')}>Back to login</Button>
          </Feedback>
        ) : (
          <LoginForm
            onEmail={() => set('Check your email')}
            provider={
              <Button variant="secondary" onClick={() => set('Discord sign-in preview')}>
                <FaDiscord size={20} />
                Continue with Discord
              </Button>
            }
          />
        )}
      </Panel>
    </section>
  )
}

export function Orders() {
  const [receipt, set] = useState('')
  return (
    <div className="stack">
      <PageTitle eyebrow="Player account">Purchase history</PageTitle>
      <Panel className="stack">
        <h2>One-time purchases</h2>
        <PurchaseHistory
          orders={products.map((p, i) => ({
            id: p.id,
            name: p.name,
            date: 'Nov ' + (23 - i) + ', 2026',
            total: money(p.unitAmount),
            refund: i === 1 ? 'Full' : '—',
            receipt: (
              <Button
                size="small"
                variant="secondary"
                onClick={() => set(p.name + ' · ' + money(p.unitAmount))}
              >
                View
              </Button>
            ),
          }))}
        />
        <Callout title="Recurring payments">
          Subscription receipts are available through the billing portal.
        </Callout>
        <ButtonLink href="#shop">Return to store</ButtonLink>
      </Panel>
      <Modal title="Sample receipt" open={!!receipt} onClose={() => set('')}>
        {receipt}
      </Modal>
    </div>
  )
}

export function Shop() {
  const [items, update] = useState<CartItem[]>([{ ...products[0], quantity: 1 }])
  const [interval, setIntervalLabel] = useState('Monthly')
  const [details, show] = useState<(typeof products)[number]>()
  const [step, set] = useState<'basket' | 'checkout' | 'success'>('basket')
  const [plan, pick] = useState<(typeof plans)[number]>()
  const [category, select] = useState('products')
  const [logged, sign] = useState(true)
  function change(id: string, n: number) {
    update(items.map((i) => (i.id === id ? { ...i, quantity: n } : i)).filter((i) => i.quantity > 0))
  }
  function add(p: (typeof products)[number]) {
    const found = items.find((i) => i.id === p.id)
    if (found) change(p.id, Math.min(p.max ?? 99, found.quantity + 1))
    else update([...items, { ...p, quantity: 1 }])
    show(undefined)
  }
  function back() {
    pick(undefined)
    set('basket')
  }
  if (step === 'success')
    return (
      <Panel>
        <Feedback state="success" title="Thanks for supporting Left4Craft!">
          <p>Preview complete. No order was placed.</p>
          <ButtonLink href="#history">View purchase history</ButtonLink>
          <Button onClick={back} variant="secondary">
            Return to store
          </Button>
        </Feedback>
      </Panel>
    )
  return (
    <div className="stack">
      <AccountBar
        user={logged ? { name: 'alex@example.com', src: face } : undefined}
        links={[
          { label: 'Manage subscriptions', href: '#shop/manage' },
          { label: 'Purchase history', href: '#history' },
        ]}
        onLogin={() => (location.hash = 'login')}
        onLogout={() => sign(false)}
      />
      <PageTitle
        eyebrow={
          <>
            <ShoppingBag size={15} />
            Server store
          </>
        }
      >
        {step === 'basket' ? 'Support the server' : 'Checkout'}
      </PageTitle>
      {step === 'basket' ? (
        <>
          <SegmentedControl
            label="Purchase type"
            value={category}
            options={[
              { label: 'One-time purchases', value: 'products' },
              { label: 'Subscriptions', value: 'plans' },
            ]}
            onChange={select}
          />
          {category === 'plans' && (
            <SegmentedControl
              options={['Monthly', 'Annual'].map((value) => ({ label: value, value }))}
              label="Billing interval"
              value={interval}
              onChange={setIntervalLabel}
            />
          )}
          <div className="three">
            {category === 'products'
              ? products.map((p) => (
                  <ProductCard
                    key={p.id}
                    name={p.name}
                    price={money(p.unitAmount)}
                    art={<img src={p.art} alt="" width={64} />}
                    description={p.description}
                  >
                    <Button onClick={() => add(p)} disabled={!!p.max && items.some((i) => i.id === p.id)}>
                      <ShoppingCart size={17} />
                      Add to cart
                    </Button>
                    <button onClick={() => show(p)}>Details</button>
                  </ProductCard>
                ))
              : plans.map((p) => (
                  <ProductCard
                    key={p.id}
                    name={p.name}
                    art={<img src={p.art} alt="" width={64} />}
                    price={
                      interval === 'Annual'
                        ? money(p.unitAmount * 10) + ' / year'
                        : money(p.unitAmount) + ' / month'
                    }
                    perks={p.perks}
                  >
                    <Button
                      onClick={() => {
                        pick(p)
                        set('checkout')
                      }}
                    >
                      Subscribe
                    </Button>
                  </ProductCard>
                ))}
          </div>
          {category === 'products' && (
            <Panel className="stack">
              <h2>Cart</h2>
              <Cart items={items} format={money} onQuantity={change}>
                <Button onClick={() => set('checkout')}>Checkout</Button>
              </Cart>
            </Panel>
          )}
          <small>
            Online since November 2013 · <ElapsedTime since={1385532000000} />
          </small>
        </>
      ) : (
        <div className="two">
          <Panel className="stack">
            <h2>Order summary</h2>
            {plan ? (
              <p>
                {plan.name} ·{' '}
                {interval === 'Annual'
                  ? money(plan.unitAmount * 10) + ' / year'
                  : money(plan.unitAmount) + ' / month'}
              </p>
            ) : (
              <Cart
                items={items}
                format={money}
                onQuantity={(id, n) => {
                  change(id, n)
                  if (!n && items.length === 1) back()
                }}
              />
            )}
            <Callout title="Preview only">Sample USD prices. No payment will be taken.</Callout>
            <Button variant="secondary" onClick={back}>
              Back to store
            </Button>
          </Panel>
          <Panel className="stack">
            <h2>Recipient</h2>
            {logged ? (
              <>
                <p>Enter Alex to preview a matching account.</p>
                <RecipientForm
                  lookup={async (name) => {
                    if (name.toLowerCase() !== 'alex') throw Error()
                    return { name: 'Alex', uuid: '00000000-0000-0000-0000-000000000001', src: face }
                  }}
                  terms={
                    <>
                      I agree to the{' '}
                      <a target="_blank" href="#terms">
                        terms
                      </a>{' '}
                      and{' '}
                      <a target="_blank" href="#privacy">
                        privacy policy
                      </a>
                      .
                    </>
                  }
                  submitLabel="Preview order confirmation"
                  onConfirm={() => {
                    if (!plan) update([])
                    set('success')
                  }}
                />
              </>
            ) : (
              <ButtonLink href="#login">Log in to continue</ButtonLink>
            )}
          </Panel>
        </div>
      )}
      <Modal title={details?.name ?? 'Product'} open={!!details} onClose={() => show(undefined)}>
        {details && (
          <div className="stack">
            <img width={64} src={details.art} alt="" />
            <p>{details.description}</p>
            <Button
              disabled={!!details.max && items.some((i) => i.id === details.id)}
              onClick={() => add(details)}
            >
              Add to cart · {money(details.unitAmount)}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
