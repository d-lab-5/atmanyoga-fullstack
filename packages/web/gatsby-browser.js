import './src/styles/global.css'
import { configureAmplify } from './src/lib/amplify'

// Only /admin/ talks to a backend; configuring here keeps SSR untouched.
configureAmplify()
