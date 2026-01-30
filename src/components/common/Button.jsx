import { Link } from 'react-router-dom'

const Button = ({ children, variant = 'primary', to, href, onClick, className = '', ...props }) => {
  const baseClasses = 'inline-block text-center font-semibold rounded-lg transition-all duration-300 px-8 py-3'
  
  const variants = {
    primary: 'bg-gold text-white hover:bg-opacity-90 hover:shadow-lg hover:-translate-y-0.5',
    secondary: 'border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white hover:shadow-lg hover:-translate-y-0.5',
    outline: 'border-2 border-teal text-teal hover:bg-teal hover:text-white hover:shadow-lg hover:-translate-y-0.5',
  }

  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button

