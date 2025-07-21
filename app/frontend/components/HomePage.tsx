import React, { useState, useEffect } from 'react';

interface HomePageProps {
  title?: string;
  subtitle?: string;
}

const HomePage: React.FC<HomePageProps> = ({ 
  title,
  subtitle
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: "⚡",
      title: "Vite.js",
      description: "高速なビルドとHot Module Replacementによる開発体験"
    },
    {
      icon: "🛤️",
      title: "Rails 8.0",
      description: "最新のRuby on Railsフレームワークによる堅牢なバックエンド"
    },
    {
      icon: "🔒",
      title: "セキュリティ",
      description: "Content Security PolicyとBrakemanによるセキュリティ対策"
    },
    {
      icon: "📱",
      title: "モダンUI",
      description: "React + TypeScriptによるモダンなフロントエンド技術"
    }
  ];

  const commands = [
    { code: "bin/dev", description: "開発サーバーを起動（Rails + Vite）" },
    { code: "bin/rails test", description: "テストスイートを実行" },
    { code: "bin/vite build", description: "プロダクション用アセットをビルド" }
  ];

  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="main-title">{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </header>

      <main className="home-main">
        <section className="features-section">
          <h2>主な機能</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <h3>{feature.icon} {feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="page-navigation" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2>ページバリエーション</h2>
          <button
            onClick={() => window.location.href = '/react'}
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: '#667eea',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              margin: '1rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            🚀 React + TypeScript + MUI版を見る
          </button>
        </section>

        <section className="getting-started">
          <h2>開発を始める</h2>
          <div className="commands-list">
            {commands.map((command, index) => (
              <div key={index} className="command-item">
                <code>{command.code}</code>
                <span>{command.description}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="status-section">
          <h2>システム状態</h2>
          <div className="status-info">
            <div className="status-item">
              <span className="status-label">フロントエンド:</span>
              <span className="status-value">React + TypeScript</span>
            </div>
            <div className="status-item">
              <span className="status-label">Rails バージョン:</span>
              <span className="status-value">8.0</span>
            </div>
            <div className="status-item">
              <span className="status-label">現在時刻:</span>
              <span className="status-value" id="current-time">
                {currentTime.toLocaleString('ja-JP')}
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;

