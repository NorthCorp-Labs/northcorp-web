import type { Stage } from '../content/products'

export const stageClass = (s: Stage) => s.toLowerCase().replace(/\s+/g, '-')

export const stageMeaning: Record<Stage, string> = {
  Live: 'Running on the web and open to customers',
  'In production': 'Deployed and in daily use by a customer',
  Delivered: 'Shipped to the customer and handed over',
  Research: 'Research programme; findings feed our products',
  Prototype: 'Working build, being prepared for launch',
}
