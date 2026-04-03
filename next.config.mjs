// next.config.mjs
import { withMDX } from '@next/mdx';
import path from 'path';

const withMDXConfig = withMDX({
  extension: /.mdx?$/,
});

export default withMDXConfig({
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  // Include any other Next.js configuration options here
});