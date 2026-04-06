/***
 * 1=>e.target.[name of the input filed].value :>SimpleForm.jsx
 * 
 * 2=>use form action and formData in the action handler.formData('name of the input filed') :>FormAction.
 * 
 * 3-1 => Controlled component.One per each field. Use State on change of the filed. useful to dynamically handle error.
 * 
 * 3-2 => handle all controlled filed on one state object const [formData, setFormData] =useState({
 * name:'',
 * password:'',
 * phone:'',
 * })
 * 
 * 4 => uncontrolled using useRef
 */
 

