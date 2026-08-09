import React from 'react'

interface HeaderTwoProps {
  title: string;
}

const HeaderTwoComponent: React.FC<HeaderTwoProps> = ({ title }) => {
  return (
    <h2 className="h2 underline mt-10">{title}</h2>
  )
}

export default HeaderTwoComponent