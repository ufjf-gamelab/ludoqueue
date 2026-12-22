import type { PhasesMenuType } from "../../GameTypes";


type SelectionMenuProps = {
    phasesMenu: PhasesMenuType;
    onClose: () => void;
}

export default function SelectionMenu({ phasesMenu , onClose }: SelectionMenuProps) {
    return (
        <main className="SelectionMenu">
            <h1 className="SelectionMenuTitle">Selecione uma Fase</h1>
            <div className="SelectionMenuGrid">
                {Object.values(phasesMenu.sections).map((section) => (
                    <div key={section.id} className="SelectionMenuItem">
                        {section.id} - {section.title}
                        {phasesMenu.phases[section.id].map((phase) => (
                            <button key={phase.phase} className="SelectionMenuPhase">
                                Fase {phase.phase}
                            </button>
                        ))}
                    </div>
                ))}
            </div>
            <button className="SelectionMenuClose" onClick={onClose}>Fechar</button>
        </main>
    );
}
