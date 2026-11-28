import React from 'react';
import dvaErrorPlugin from '@/plugins/onError';
import RouteTransitionRouter from '@/runtime/RouteTransitionRouter';

export const dva = {
  plugins: [dvaErrorPlugin],
};

export function rootContainer(container: React.ReactNode, opts: any) {
  return (
    <RouteTransitionRouter
      history={opts.history}
      plugin={opts.plugin}
      routes={opts.routes}
    />
  );
}
