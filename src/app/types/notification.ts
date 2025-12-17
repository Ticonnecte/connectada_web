export type Severity = 'success' | 'info' | 'warning' | 'error'

export interface INotification {
  message: string
  type: Severity
  duration?: number | null
}

// export class Notification implements INotification {
//   message: string
//   type: Severity
//   duration: number

//   constructor() {
//     this.message = ''
//     this.type = 'error'
//     this.duration = 5000
//   }
// }