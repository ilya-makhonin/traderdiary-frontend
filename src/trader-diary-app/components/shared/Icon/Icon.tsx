import React from 'react'
import classNames from 'classnames'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import IconStyles from './IconStyles'

const IconImages = {
    Checkbox: {
        CheckboxOn: {
            white: require('./Images/Checkbox/white_checkbox_on.png'),
        },
        CheckboxOff: {
            white: require('./Images/Checkbox/white_checkbox_off.png'),
        },
    },

    Logo: {
        white: require('./Images/Logo/white_logo.png'),
        blue: require('./Images/Logo/blue_logo.png'),
    },

    Check: {
        green: require('./Images/green_check.png'),
    },

    LoginCorner: {
        white: require('./Images/white_login_corner.png'),
    },

    Quotes: {
        lightBlue: require('./Images/lightblue_quotes.png'),
    },

    Logout: {
        blue: require('./Images/blue_logout.png'),
    },

    Plus: {
        blue: require('./Images/blue_plus.png'),
    },

    Clip: {
        blue: require('./Images/blue_clip.png'),
    },

    AccountVerifier: {
        green: require('./Images/account_verifier.png'),
    },

    Editing: {
        blue: require('./Images/editing.png'),
    },

    Trash: {
        blue: require('./Images/trash.png'),
    },

    Close: {
        blue: require('./Images/close.png'),
    },

    FileIcon: {
        blue: require('./Images/fileIcon.png'),
    },

    Arrow: {
        Left: {
            blue: require('./Images/arrow_left.png'),
        },
        Right: {
            blue: require('./Images/arrow_right.png'),
        },
    },

    Calendar: {
        gray: require('./Images/calendar.png'),
    },

    CalendarWithDate: {
        blue: require('./Images/calendar_with_date.png'),
    },

    Dropdown: {
        Select: {
            gray: require('./Images/Dropdown/IconSelect.png'),
        },
        Clear: {
            blue: require('./Images/Dropdown/IconClear.png'),
        },
    },

    TextEditor: {
        Blockquote: {
            black: require('./Images/TextEditor/blockquote.png'),
        },
        Bold: {
            black: require('./Images/TextEditor/bold.png'),
        },
        Italic: {
            black: require('./Images/TextEditor/italic.png'),
        },
        Underline: {
            black: require('./Images/TextEditor/underline.png'),
        },
        Link: {
            black: require('./Images/TextEditor/link.png'),
        },
        File: {
            black: require('./Images/TextEditor/file.png'),
        },
    },
}

const getIconByType = (type: Enums.IconType): string => {
    switch (type) {
        case 'CheckboxOn':
            return IconImages.Checkbox.CheckboxOn.white
        case 'CheckboxOff':
            return IconImages.Checkbox.CheckboxOff.white
        case 'WhiteLogo':
            return IconImages.Logo.white
        case 'BlueLogo':
            return IconImages.Logo.blue
        case 'GreenCheck':
            return IconImages.Check.green
        case 'WhiteLoginCorner':
            return IconImages.LoginCorner.white
        case 'LightBlueQuotes':
            return IconImages.Quotes.lightBlue
        case 'BlueLogout':
            return IconImages.Logout.blue
        case 'BluePlus':
            return IconImages.Plus.blue
        case 'BlueClip':
            return IconImages.Clip.blue
        case 'AccountVerifier':
            return IconImages.AccountVerifier.green
        case 'Editing':
            return IconImages.Editing.blue
        case 'Trash':
            return IconImages.Trash.blue
        case 'Close':
            return IconImages.Close.blue
        case 'ArrowLeft':
            return IconImages.Arrow.Left.blue
        case 'ArrowRight':
            return IconImages.Arrow.Right.blue
        case 'Calendar':
            return IconImages.Calendar.gray
        case 'CalendarWithDate':
            return IconImages.CalendarWithDate.blue
        case 'DropdownSelect':
            return IconImages.Dropdown.Select.gray
        case 'DropdownClear':
            return IconImages.Dropdown.Clear.blue
        case 'TextEditorBold':
            return IconImages.TextEditor.Bold.black
        case 'TextEditorItalic':
            return IconImages.TextEditor.Italic.black
        case 'TextEditorUnderline':
            return IconImages.TextEditor.Underline.black
        case 'TextEditorLink':
            return IconImages.TextEditor.Link.black
        case 'TextEditorFile':
            return IconImages.TextEditor.File.black
        case 'TextEditorBlockquote':
            return IconImages.TextEditor.Blockquote.black
        case 'FileIcon':
            return IconImages.FileIcon.blue
        default:
            throw new Error('Error icon type!')
    }
}

const getIconSize = (size: Enums.IconSizeType, classes: any): string => {
    switch (size) {
        case 'XXSmall':
            return classes.xxSmall
        case 'ExtraSmall':
            return classes.extraSmall
        case 'Small':
            return classes.small
        case 'Medium':
            return classes.medium
        case 'Large':
            return classes.large
        case 'ExtraLarge':
            return classes.extraLarge
        case 'Loader':
            return classes.loader
        case 'Regular':
            return classes.regular
        case 'FullScreen':
            return classes.fullScreen
        case 'Logo':
            return classes.logo
        case 'LoginQuotes':
            return classes.loginQuotes
        case 'Logout':
            return classes.logout
        default:
            throw new Error('Error icon size type!')
    }
}

const Icon: React.FunctionComponent<Models.IIconProps> = (props: Models.IIconProps): React.ReactElement<Element> => {
    const classes = IconStyles(props.rotate ? props.rotate : 0)

    const icon: string = getIconByType(props.type)
    const size: string = getIconSize(props.size, classes)

    return (
        <img
            src={icon}
            className={classNames(classes.baseIconStyles, classes.rotate, size)}
        />
    )
}

export default Icon
