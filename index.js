import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'session-rename-tool'
export const inject = ['tools', 'sessionTitle']

/**
 * Register the rename_session tool. The accepted name is appended to the
 * session log with source `user`, which pins it against automatic titles.
 * @param ctx - plugin context with the tools registry and title service.
 */
export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'rename_session',
    description: 'Rename the session this call runs in. The accepted name becomes its title in the session list, survives resume, and stops automatic title generation from replacing it.',
    parameters: {
      title: {
        type: 'string',
        required: true,
        description: 'New session name. Surrounding whitespace is trimmed and a name that normalizes to empty is rejected.',
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          title: {
            type: 'string',
            required: true,
            description: 'Session name the Host accepted, after normalization.',
          },
        },
      },
      render: (_args, value) => [{ type: 'text', text: `Renamed session to "${value.title}".` }],
    },
    execute(args, exec) {
      if (exec.agent === undefined) throw new Error('rename_session requires a live agent session')
      const snapshot = ctx.sessionTitle.rename(exec.agent.session, args.title)
      return { title: snapshot.title }
    },
  }))
}
