'use client'

interface ButtonProps {
    text?: string
    rIcon?: React.ReactNode
    icon?: React.ReactNode
    lIcon?: React.ReactNode
    color: string
    size: string
    action?: () => void
    disable?: boolean
}

interface Colors {
    [key: string]: string
}

interface Sizes {
    [key: string]: string
}

const colors: Colors = {
    primary: `
    bg-primary-50 text-light-10
    hover:bg-primary-70
    focus:bg-primary-70
    `,
    secondary: `
    bg-light-50 text-secondary-90
    hover:bg-light-70
    focus:border-2 focus:border-light-90
    `,
    disabled: `
    bg-light-50 text-light-90
    `,
    danger: `
    bg-light-10 text-danger-10 border-2 border-danger-10
    hover:bg-danger-10 hover:text-light-10
    focus:border-2 focus:border-danger-50 focus:bg-danger-10 focus:text-danger-90
    `,
    success: `
    bg-success-30 text-light-10
    hover:bg-success-10
    focus:border-2 focus:border-success-90 focus:bg-success-10 focus:text-success-90
    `
}

const sizes: Sizes = {
    big: `p-2 md:px-2 md:py-2 md:font-small md:tracking-normal md:text-sm lg:px-6 lg:py-2 lg:font-medium lg:tracking-tight lg:text-base`,
    mid: `px-4 py-[6px] font-medium tracking-tight text-sm`,
    small: `px-4 py-[6px] font-medium tracking-wide text-xs`,
    square: `p-2 font-medium tracking-tight text-sm`
}


const Button: React.FC<ButtonProps> = ({ text, color, lIcon, icon, rIcon, size, action, disable }) => {

    return (
        <button
            className={`${sizes[size]} ${colors[color]} 
            whitespace-nowrap transition-colors duration-200 flex items-center justify-center gap-2 rounded-lg ${disable ? 'cursor-not-allowed bg-secondary-10 hover:bg-secondary-10' : 'cursor-pointer'}`}
            onClick={action}
            disabled={disable}
        >
            <span className="block ml-2">
                {lIcon}
            </span>
            <span className="hidden md:block">
                {text ? <p>{disable ? 'Guardando...' : text}</p> : <span>{icon}</span>}
            </span>
            <span>
                {rIcon}
            </span>
        </button>
    )
}

export default Button