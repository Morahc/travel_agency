import { Seal } from './Seal';

export const Loading = () => {
  return (
    <div role='status' className='grid min-h-svh place-items-center bg-paper'>
      <Seal turning className='size-20 text-stamp/60' />
      <span className='sr-only'>Loading</span>
    </div>
  );
};
