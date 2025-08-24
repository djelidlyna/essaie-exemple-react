import React from 'react'
import Tableproduct from './tableproduct'
import Chartproduct from './chartproduct'

function dashboard() {
    const data = [];
    const name='hello'

  return (
    <div>

<Tableproduct data={data} name={name} />
{/* <Chartproduct data={data} name={name} /> */}

    </div>
  )
}

export default dashboard