import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('portfolio', () => {
  it('renders the dual-track positioning and prioritized navigation', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /connecting business transformation with intelligent systems built for practical impact/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Strategy & Transformation Associate Consultant · Software Developer & ML Engineer'),
    ).toBeInTheDocument()

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    expect(
      within(navigation).getAllByRole('link').map((link) => link.textContent?.trim()),
    ).toEqual([
      'Experience',
      'Projects',
      'Research & Publications',
      'Expertise',
      'Credentials',
      'Connect',
    ])

    const homeLink = screen.getByRole('link', { name: /kaung sithu, back to top/i })
    expect(homeLink.querySelector('img')?.getAttribute('src')).toMatch(/\/favicon\.svg$/)
  })

  it('presents experience before projects and research', () => {
    render(<App />)

    const experienceSection = document.querySelector('#experience')
    const projectsSection = document.querySelector('#projects')
    const researchSection = document.querySelector('#research')

    expect(experienceSection).not.toBeNull()
    expect(projectsSection).not.toBeNull()
    expect(researchSection).not.toBeNull()
    expect(
      experienceSection!.compareDocumentPosition(projectsSection!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      projectsSection!.compareDocumentPosition(researchSection!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('renders the complete five-publication record', () => {
    render(<App />)

    const publicationHeading = screen.getByRole('heading', {
      name: 'Five contributions, one research direction.',
    })
    const publicationIndex = publicationHeading.closest('.publication-index') as HTMLElement

    expect(publicationIndex).not.toBeNull()
    expect(within(publicationIndex).getAllByRole('listitem')).toHaveLength(5)
    expect(
      within(publicationIndex).getByRole('link', {
        name: /interfuserdvs: event-enhanced sensor fusion/i,
      }),
    ).toHaveAttribute('href', 'https://arxiv.org/abs/2605.04355')
    expect(
      within(publicationIndex).getByRole('link', {
        name: /microseconds matter: temporal and perceptual metrics/i,
      }),
    ).toHaveAttribute('href', 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6442903')
  })

  it('renders the Capgemini experience as a current role', () => {
    render(<App />)

    const experienceSection = screen.getByRole('heading', {
      name: 'Working across transformation and technology.',
    }).closest('section') as HTMLElement

    expect(experienceSection).not.toBeNull()
    expect(within(experienceSection).getByRole('heading', { name: 'Strategy & Transformation Associate Consultant' })).toBeInTheDocument()
    expect(within(experienceSection).getByText('Capgemini')).toBeInTheDocument()
    expect(within(experienceSection).getByText('September 2026 — Present')).toBeInTheDocument()
  })

  it('renders the completed AGH machine-learning research period', () => {
    render(<App />)

    const experienceSection = screen.getByRole('heading', {
      name: 'Working across transformation and technology.',
    }).closest('section') as HTMLElement

    expect(experienceSection).not.toBeNull()
    expect(within(experienceSection).getByRole('heading', { name: 'Machine Learning Research' })).toBeInTheDocument()
    expect(within(experienceSection).getByText('AGH University of Science and Technology')).toBeInTheDocument()
    expect(within(experienceSection).getByText('June 2024 — July 2026')).toBeInTheDocument()
  })

  it('opens and closes the mobile navigation accessibly', async () => {
    const user = userEvent.setup()
    render(<App />)

    const menuButton = screen.getByRole('button', { name: 'Open navigation' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true')

    await user.click(screen.getByRole('link', { name: 'Research & Publications' }))
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('reveals all five projects on request', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.queryByRole('heading', { name: 'School Management System' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'View all five projects' }))

    expect(screen.getByRole('heading', { name: 'School Management System' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'QR Code Attendance System' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Show selected projects' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('reveals every credential and keeps verification links external', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.queryByRole('heading', { name: 'Data Analysis with R Programming' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'View all eleven credentials' }))

    expect(screen.getByRole('heading', { name: 'Data Analysis with R Programming' })).toBeInTheDocument()
    const credentialLink = screen.getAllByRole('link', { name: 'Verify credential' })[0]
    expect(credentialLink).toHaveAttribute('target', '_blank')
    expect(credentialLink).toHaveAttribute('rel', 'noreferrer')
  })

  it('keeps only one expertise group open at a time', async () => {
    const user = userEvent.setup()
    render(<App />)

    const collaborationHeading = screen
      .getAllByText('Collaboration')
      .find((element) => element.closest('summary'))
    const collaborationGroup = collaborationHeading?.closest('details')
    const softwareDevelopmentSummary = screen.getByText('Software Development & IT').closest('summary')
    const softwareDevelopmentGroup = softwareDevelopmentSummary?.closest('details')

    expect(collaborationHeading).toBeDefined()
    expect(collaborationGroup).toHaveAttribute('open')
    expect(softwareDevelopmentSummary).not.toBeNull()
    expect(softwareDevelopmentGroup).not.toHaveAttribute('open')

    await user.click(softwareDevelopmentSummary!)

    expect(collaborationGroup).not.toHaveAttribute('open')
    expect(softwareDevelopmentGroup).toHaveAttribute('open')
  })

  it('uses safe external attributes for public profiles', () => {
    render(<App />)

    const githubLinks = screen.getAllByRole('link', { name: /github/i })
    const linkedinLinks = screen.getAllByRole('link', { name: /linkedin/i })

    for (const link of [...githubLinks, ...linkedinLinks]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })

  it('carries the dual-track positioning through the final call to action', () => {
    render(<App />)

    const footer = screen.getByRole('contentinfo')

    expect(within(footer).getByText('Open to business and technology opportunities')).toBeInTheDocument()
    expect(
      within(footer).getByRole('heading', {
        name: 'Let’s turn complex challenges into practical progress.',
      }),
    ).toBeInTheDocument()
  })
})
