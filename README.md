## Pre requisites
Vue Quickstart <br />
https://vuejs.org/guide/quick-start.html

Download node js <br />
https://nodejs.org/en/download/package-manager

## Project Structures
```
CAR Web
|
|-- public
|   |-- app-config.json             #for storing config (ex: api url)
|   |-- themes                      #contains the light and dark mode theme
|   |-- web.config                  #web config for iis

|-- src
|   |--App.Vue                      #Main Vue file 
|   |--main.js                      #Main Vue file
|   |--i18n.js                      #library for multi language
|   |--.env                         #environment specific config(usually for background color/feature flags)
|   |--assets                       #for storing css/images/sass files
|   |--components                   #for creating small and reuseable components used by the system (usually calls by views' pages)
|   |--composables                  #ignore this folder
|   |--layouts                      #different layout for before login and after login
|   |--locales                      #for language files 
|   |--router                       #for storing routes in the system
|   |--store                        #for state management (action, getters, index, mutation)
|   |--utils                        #for reuseable javascript function (ex: date to string with specific format, raw number to string with comma separator)
|   |--views                        #pages in the system
```


## Project setup
### Install libraries used by the project (based on packages.json)
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

## Common libraries used in the project

Axios - For Api Calling <br />
https://github.com/axios/axios

Vuex - State Management <br />
https://github.com/vuejs/vuex

Bootstrap Icons - Icon Pack in the Template <br />
https://icons.getbootstrap.com/

Prime VUE - UI Component <br />
https://primevue.org/

Vue Toastification - Toast Message <br />
https://github.com/Maronato/vue-toastification


