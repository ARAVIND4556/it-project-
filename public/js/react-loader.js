// React.js Loading Screen Component
// Built using raw React.createElement to run natively without Babel parser overhead

class LoadingScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      progress: 0,
      visible: true,
      fadeClass: 'fade-in'
    };
  }

  componentDidMount() {
    // Progress counter simulation
    this.interval = setInterval(() => {
      this.setState(prevState => {
        if (prevState.progress >= 100) {
          clearInterval(this.interval);
          this.triggerFadeOut();
          return { progress: 100 };
        }
        // Random increment for realistic load simulation
        const increment = Math.floor(Math.random() * 25) + 15;
        return { progress: Math.min(prevState.progress + increment, 100) };
      });
    }, 120);
  }

  componentWillUnmount() {
    if (this.interval) clearInterval(this.interval);
  }

  triggerFadeOut() {
    this.setState({ fadeClass: 'fade-out' });
    // Remove element after CSS fade animation finishes
    setTimeout(() => {
      this.setState({ visible: false });
    }, 400); // matches style transition duration
  }

  render() {
    if (!this.state.visible) return null;

    // Outer Overlay
    return React.createElement(
      'div',
      { 
        className: `react-loader-overlay ${this.state.fadeClass}`,
        style: {
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: '#080810',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily: "'Outfit', sans-serif"
        }
      },
      // Glowing load card
      React.createElement(
        'div',
        {
          style: {
            background: 'rgba(18, 18, 36, 0.7)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
            padding: '3rem',
            borderRadius: '16px',
            textAlign: 'center',
            minWidth: '320px',
            boxShadow: '0 0 30px rgba(138, 43, 226, 0.25)'
          }
        },
        // React logo symbol
        React.createElement(
          'div',
          {
            className: 'react-logo-spinner',
            style: {
              fontSize: '3.5rem',
              marginBottom: '1.5rem',
              animation: 'spin 4s linear infinite',
              display: 'inline-block'
            }
          },
          '⚛️'
        ),
        // Title
        React.createElement(
          'h2',
          {
            style: {
              color: '#fff',
              fontSize: '1.5rem',
              marginBottom: '0.5rem',
              fontWeight: 700
            }
          },
          'React Engine Init'
        ),
        // Subtitle
        React.createElement(
          'p',
          {
            style: {
              color: '#9ca3af',
              fontSize: '0.85rem',
              marginBottom: '2rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }
          },
          'Connecting SQL Database...'
        ),
        // Progress percentage indicator
        React.createElement(
          'div',
          {
            style: {
              color: '#00f0ff',
              fontSize: '1.6rem',
              fontWeight: 800,
              fontFamily: "'Fira Code', monospace",
              marginBottom: '0.8rem',
              textShadow: '0 0 10px rgba(0,240,255,0.3)'
            }
          },
          `${this.state.progress}%`
        ),
        // Progress bar track
        React.createElement(
          'div',
          {
            style: {
              width: '100%',
              height: '4px',
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '50px',
              overflow: 'hidden'
            }
          },
          // Progress bar fill
          React.createElement('div', {
            style: {
              width: `${this.state.progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #00f0ff 0%, #8a2be2 100%)',
              transition: 'width 0.1s linear',
              borderRadius: '50px'
            }
          })
        )
      )
    );
  }
}

// Mount the React Loader component to the root DOM node
const loaderRootNode = document.getElementById('react-loader-root');
if (loaderRootNode) {
  const root = ReactDOM.createRoot(loaderRootNode);
  root.render(React.createElement(LoadingScreen));
}
