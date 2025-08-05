import { useState } from 'react'

function App() {
  const [nestedObjected, setNestedObject] = useState({
    taxi: 'Ücret karşılığında yolcu taşımak için lisanslı bir araç',
    food: {
      sushi:
        'Deniz ürünleri ve sebzelerle birlikte sunulan geleneksel bir Japon yemeği',
      apple: {
        Honeycrisp:
          "MAES Bahçe Araştırma Merkezi'nde geliştirilen bir elma çeşidi",
        Fuji: "Tohoku Araştırma İstasyonu'nda yetiştiriciler tarafından geliştirilen bir elma çeşidi",
      },
    },
  })

  return (
    <div className='box' style={{ background:"gray", display:'grid',placeItems:"center", height:"97vh", paddingTop: 40 }}>
      <DisplayNested nestedObjected={nestedObjected} />
    </div>
  )
}

const DisplayNested = ({ nestedObjected }) => {
  const renderobj = (data,padding= 0) => {
    let elements = []

    for (let key in data) {
      if (typeof data[key] === 'string') {
        elements.push(
          <div style={{ paddingLeft: padding }} key={key}>
            <b>{key}</b>: {data[key]}
          </div>
        )
      } else {
        elements.push(
          <div key={key}>
            <b>{key}</b>:
              <div style={{ paddingLeft: 20 }}>{renderobj(data[key])}</div>
          </div>
        )
    }
  }
    return elements
  }

  return <div>{renderobj(nestedObjected, 0)}</div>
}

export default App
