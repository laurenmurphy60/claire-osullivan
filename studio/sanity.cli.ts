import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '977sgffl',
    dataset: 'production',
  },
  // The editor's address: https://claireosullivan.sanity.studio
  studioHost: 'claireosullivan',
  deployment: {
    autoUpdates: true,
  },
})
