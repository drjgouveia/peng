import type { ReportData } from '../reportTypes';

export function CoverPage({ data }: { data: ReportData }) {
    const { project } = data;

    return (
        <div className="report-page flex flex-col justify-between min-h-[100vh] px-16 py-20">
            {/* Top spacer */}
            <div />

            {/* Center content */}
            <div className="text-center flex-1 flex flex-col justify-center">
                <h1 className="text-5xl font-bold mb-6 leading-tight">{project.name || 'Penetration Test Report'}</h1>
                {project.clientName && (
                    <p className="text-xl text-gray-600 mb-2">Prepared for: <span className="font-semibold text-black">{project.clientName}</span></p>
                )}
                {project.assessorName && (
                    <p className="text-lg text-gray-500">By: {project.assessorName}</p>
                )}
            </div>

            {/* Bottom metadata - only filled fields */}
            <div className="border-t-2 border-black pt-6">
                {(() => {
                    const period = project.assessmentDateStart && project.assessmentDateEnd && project.assessmentDateStart !== project.assessmentDateEnd
                        ? `${project.assessmentDateStart} - ${project.assessmentDateEnd}`
                        : project.assessmentDateStart || project.assessmentDateEnd || '';
                    const items: { label: string; value: string; align: string }[] = [];
                    if (project.reportDate) items.push({ label: 'Report Date', value: project.reportDate, align: 'text-left' });
                    if (project.showVersion && project.reportVersion) items.push({ label: 'Version', value: project.reportVersion, align: 'text-center' });
                    if (period) items.push({ label: 'Assessment Period', value: period, align: 'text-right' });
                    if (items.length === 0) return null;
                    return (
                        <div
                            className="grid gap-4 text-sm"
                            style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
                        >
                            {items.map((item) => (
                                <div key={item.label} className={item.align}>
                                    <p className="text-gray-500 uppercase text-xs tracking-wider mb-1">{item.label}</p>
                                    <p className="font-semibold">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    );
                })()}
            </div>
        </div>
    );
}
