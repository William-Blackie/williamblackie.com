import Link from 'next/link'
import clsx from 'clsx'

const variantStyles = {
    primary: 'button-primary font-semibold active:opacity-90',
    secondary: 'button-secondary font-medium active:text-ctp-text/70',
}

type ButtonProps = {
    variant?: keyof typeof variantStyles
} & (
    | (React.ComponentPropsWithoutRef<'button'> & { href?: undefined })
    | React.ComponentPropsWithoutRef<typeof Link>
)

export function Button({
    variant = 'primary',
    className,
    ...props
}: ButtonProps): React.ReactElement {
    className = clsx(
        'theme-focus inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm transition motion-safe:hover:scale-[1.02] motion-safe:active:scale-[0.98]',
        variantStyles[variant],
        className,
    )

    return typeof props.href === 'undefined' ?
            <button className={className} {...props} />
        :   <Link className={className} {...props} />
}
