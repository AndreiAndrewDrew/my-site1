const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

module.exports = (phase) => {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      env: {
        mongodb_username: 'andrew',
        mongodb_password: 'hC0nhjuFG58OU6rt',
        mongodb_clustername: 'cluster0',
        mongodb_database: 'my-site-dev',
      },
    };
  }

  return {
    env: {
      mongodb_username: 'andrew',
      mongodb_password: 'hC0nhjuFG58OU6rt',
      mongodb_clustername: 'cluster0',
      mongodb_database: 'my-site',
    },
  };
};
