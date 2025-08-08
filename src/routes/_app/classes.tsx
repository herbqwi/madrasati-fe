import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/classes')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_app/classes"!</div>
}
