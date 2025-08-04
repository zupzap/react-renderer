import webpack from 'webpack';
import path from 'path';
import fs from 'fs/promises';
import HtmlWebpackPlugin from 'html-webpack-plugin';

export interface BuildResult {
  success: boolean;
  error?: string;
  buildId: string;
}

export class BuildService {
  private buildsDir = path.join(process.cwd(), 'builds');

  constructor() {
    this.ensureBuildsDir();
  }

  private async ensureBuildsDir() {
    try {
      await fs.access(this.buildsDir);
    } catch {
      await fs.mkdir(this.buildsDir, { recursive: true });
    }
  }

  async buildSandbox(sandboxId: string): Promise<BuildResult> {
    const sandboxPath = path.join(process.cwd(), 'sandboxes', sandboxId);
    const buildPath = path.join(this.buildsDir, sandboxId);

    try {
      // Ensure build directory exists
      await fs.mkdir(buildPath, { recursive: true });

      const webpackConfig = this.createWebpackConfig(sandboxPath, buildPath, sandboxId);
      
      return new Promise((resolve) => {
        webpack(webpackConfig, (err, stats) => {
          if (err || stats?.hasErrors()) {
            const error = err?.message || stats?.toString();
            console.error('Build error:', error);
            resolve({
              success: false,
              error: error,
              buildId: sandboxId
            });
          } else {
            resolve({
              success: true,
              buildId: sandboxId
            });
          }
        });
      });
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown build error',
        buildId: sandboxId
      };
    }
  }

  async getBuiltSandbox(sandboxId: string): Promise<string> {
    const buildPath = path.join(this.buildsDir, sandboxId);
    const htmlPath = path.join(buildPath, 'index.html');
    
    try {
      let html = await fs.readFile(htmlPath, 'utf-8');
      
      // Webpack should handle the correct paths with publicPath
      
      // Add React and ReactDOM from CDN since we externalized them
      const reactScripts = `
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>`;
      
      html = html.replace('</head>', `${reactScripts}\n  </head>`);
      
      return html;
    } catch (error) {
      throw new Error(`Built sandbox not found: ${sandboxId}`);
    }
  }

  private createWebpackConfig(sandboxPath: string, buildPath: string, sandboxId?: string): webpack.Configuration {
    const publicPath = sandboxId ? `/api/sandbox/${sandboxId}/` : './';
    
    return {
      mode: 'development',
      entry: path.join(sandboxPath, 'src', 'index.tsx'),
      output: {
        path: buildPath,
        filename: 'bundle.js',
        clean: true,
        publicPath
      },
      resolve: {
        extensions: ['.tsx', '.ts', '.js', '.jsx']
      },
      module: {
        rules: [
          {
            test: /\.(ts|tsx)$/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: [
                  '@babel/preset-react',
                  '@babel/preset-typescript'
                ]
              }
            },
            exclude: /node_modules/
          },
          {
            test: /\.css$/,
            use: ['style-loader', 'css-loader']
          }
        ]
      },
      plugins: [
        new HtmlWebpackPlugin({
          template: path.join(sandboxPath, 'public', 'index.html'),
          filename: 'index.html',
          inject: 'body'
        })
      ],
      externals: {
        react: 'React',
        'react-dom': 'ReactDOM'
      },
      devtool: 'inline-source-map'
    };
  }
}