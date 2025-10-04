import React from 'react'
import styled from 'styled-components'
import { IoMdCloseCircleOutline } from 'react-icons/io'

interface Props {
  value: string
  handleSearch: (searchTerm: string) => void
}

export default function LibrarySearch({ value, handleSearch }: Props): JSX.Element {
  const inputRef = React.useRef<HTMLInputElement | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const val = e.target.value
    handleSearch(val)
  }

  const handleClear = (): void => {
    handleSearch('')
    inputRef.current?.focus()
  }

  return (
    <Wrapper>
      <Input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Search library..."
        aria-label="Search library"
      />
      {value ? (
        <ClearButton onClick={handleClear} aria-label="Clear search" title="Clear search">
          <IoMdCloseCircleOutline size={18} />
        </ClearButton>
      ) : null}
    </Wrapper>
  )
}

const accentPink = '#FA4EAB'

const Wrapper = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
`

const Input = styled.input`
  padding: 8px 36px 8px 12px; /* room for clear button on the right */
  border: 2px solid rgba(250, 78, 171, 0.25);
  border-radius: 6px;
  min-width: 220px;
  background: transparent;
  color: #fff;
  outline: none;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;

  &::placeholder {
    color: rgba(254, 131, 198, 0.7);
  }

  &:focus {
    border-color: ${accentPink};
    box-shadow: 0 0 0 4px rgba(250, 78, 171, 0.08);
  }
`

const ClearButton = styled.button`
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  padding: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;

  &:hover {
    color: ${accentPink};
  }
`
