import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/grades')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_app/grades"!</div>
}
