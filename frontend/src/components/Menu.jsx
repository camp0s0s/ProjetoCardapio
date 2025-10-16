import MenuItem from "./Menuitem"

const Menu = () => {
  return (
    <div>
        {MenuItem.map((item)=>(
            <MenuItem key={item} {...item}/>
        ))}
      
    </div>
  )
}

export default Menu
