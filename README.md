# Frontend Mentor - Personal finance app solution

This is a solution to the [Personal finance app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/personal-finance-app-JfjtZgyMt1)

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- See all of the personal finance app data at-a-glance on the overview page
- View all transactions on the transactions page with pagination for every ten transactions
- Search, sort, and filter transactions
- Create, read, update, delete (CRUD) budgets and saving pots
- View the latest three transactions for each budget category created
- View progress towards each pot
- Add money to and withdraw money from pots
- View recurring bills and the status of each for the current month
- Search and sort recurring bills
- Receive validation messages if required form fields aren't completed
- Navigate the whole app and perform all actions using only their keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page



### Links

- Solution URL: [My solution](https://your-solution-url.com)
- Live Site URL: [Take a look :)](fascinating-croissant-a9249b.netlify.app)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Vite](https://vite.dev/) - Fast frontend build tool powering the next generation of web applications.
- [TypeScript](https://www.typescriptlang.org/) - TypeScript is a strongly typed programming language that builds on JavaScript
- [Tailwindcss](https://tailwindcss.com/) - A utility-first CSS framework
- [Headless UI](https://headlessui.com/) - UI components
- [React router](https://reactrouter.com/) - Enables you to implement dynamic routing in a web app
- [Zustand](https://zustand.docs.pmnd.rs/getting-started/introduction) - State management library
- [React hook form](https://react-hook-form.com/) - A lightweight, high-performance, and extensible library for building and validating forms in React applications


### What I learned

- Headless UI: How to render something based on the "open" render prop. In this particular case I used it to rotate the caret image when a user clicked on a button.

```js
  <Listbox value={selectedFilter} onChange={setSelectedFilter} > {/* HeadLess UI component*/}
      {({ open }) => (
          <>
              <ListboxButton className="md:border md:py-2 md:px-6 md:rounded-lg md:flex md:justify-center md:items-center md:gap-2 cursor-pointer">
                  <img src="/images/icon-sort-mobile.svg" alt="Filter icon" className='w-6 md:hidden' />
                  <span className='hidden md:block capitalize'>{selectedFilter}</span>
                  <img src="/images/icon-caret-down.svg" alt="Caret icon" className={`hidden md:block transition-transform duration-300 ${open ? 'rotate-180' : ''}`} /> { /* <--- This is the image */}
              </ListboxButton>

              <ListboxOptions
                  anchor="bottom end"
                  className="space-y-4 p-4 border border-grey-100 rounded-lg bg-white [--anchor-gap:30px] md:[--anchor-gap:20px] shadow md:py-0"
              >
          {/*......*/}
              </ListboxOptions>
          </>
      )}
  </Listbox>
```
- React Hook Form: I learned how to use the <Controller/> component, this wrapper component allows you to integrate external components and still be able to use all the advantages of react-hook-form, in this case I wanted to use the Listbox component from HeadlessUI. 

```js
export default function BudgetForm({  errors, register, control, editBudgetCategory }: NewBudgetFormProps) {
    const budgets = useFinanceStore((state) => state.budgets);
    const usedBudgetCategories  = budgets.map((budget) => budget.category);
    const categoryUsageMap  = mapCategoryUsage(usedBudgetCategories);
    return (
        <>
            <div>
                <label htmlFor="name" className="font-bold text-grey-500 block">Budget Category</label>
                <select
                  {/*...*/}
                </select>
            </div>

                <label htmlFor="theme" className="block font-bold text-grey-500 mb-2">Theme</label>
                <Controller
                    name="theme"
                    control={control}
                    render={({ field }) => (
                        <ColorsListBox  field={field} data={budgets}/>
                    )}
                />
            </div>
        </>
    )
}

```

### Useful resources

- [How To Create Dynamic Donut Charts](https://www.smashingmagazine.com/2023/03/dynamic-donut-charts-tailwind-css-react/) - This is an amazing article which helped me to create a dynamic donut chart.


## Author

- Frontend Mentor - [@DanVillanueva30](https://www.frontendmentor.io/profile/DanVillanueva30)

