// https://github.com/stephenscaff/animated-cursor

import AnimatedCursor from 'animated-cursor'

if (document.querySelector('#cursor ')) {
    let blendOpts = {
        cursorInnerSelector: '#cursor-inner',
        cursorOuterSelector: '#cursor-outer',
        hasOuterBlendMode: false,
        color: '#3b82f6', // tailwind blue-500
        outerAlpha: 0.25,
        outerBorderSize: 1,
        size: {
            inner: 6,
            outer: 40
        },
        hoverScale: {
            inner: 0.25,
            outer: 0.25
        },
        clickScale: {
            inner: 3.5,
            outer: 0.1
        }
    }

    const blendCursor = AnimatedCursor(blendOpts)

    blendCursor.init()
}
