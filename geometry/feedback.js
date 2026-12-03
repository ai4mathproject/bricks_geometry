import {rules} from './board/index.js';
import {readChoice} from './editor.js';

export function explainGeometryResult(source,result,lang){
  if(result.ok||result.incomplete||result.placeholder||!Array.isArray(result.diagnostics))return result;
  const rows=source.split('\n'),zh=lang==='zh';
  const explain=d=>{
    const line=rows[(d.sourceLine??0)-1]||'';
    const prefix=/^(.*) \/- (geometry|evidence|board) -\/$/.exec(line);
    if(!prefix||d.severity!=='error')return d;
    const s=readChoice(prefix[1]);
    let title,note;
    if(prefix[2]==='board'){
      const rule=rules.get(s.rule);
      title=zh?'“'+(rule?.label[0]||'这一步')+'”还缺少依据。':'The selected objects do not yet justify this rule.';
      note=rule?.note[zh?0:1]||'';
      if(s.value)note+=' '+(zh?'再核对你填的数 '+s.value+' 和单位。':'Check your proposed value '+s.value+' and its unit.');
    }else if(prefix[2]==='evidence'){
      title=zh?'这个条件还推不出所选结论。':'The selected evidence does not yet give this conclusion.';
      note=s.method==='calculate'?(zh?'检查数值和单位，再确认勾选了计算需要的等式。':'Check the value and units, then the equations used for the calculation.'):
        (zh?'等式要首尾相接；要代入的量也应出现在当前目标里。':'For a chain, the middle quantities must match. For substitution, look for the quantity in the current goal.');
    }else if(s.kind==='collinear'){
      title=zh?'还不能说明这三个点共线。':'This does not establish collinearity.';
      note=zh?'沿选中的直线检查三个点。它必须经过每一个点。':'Trace the selected line and check that it passes through each point.';
    }else if(s.kind==='triangles'){
      title=zh?'这次全等判定还有条件没有依据。':'This congruence test still needs evidence.';
      note=zh?'对照两图中的顶点顺序。先记下对应边和角的等式，或者选择“把条件列出来，逐项证明”。':'Check the vertex pairing. Establish the matching sides and angles, or open the conditions as proof goals.';
    }else if(s.kind==='parallel'||s.why==='alternate'){
      title=zh?'还不能用这条截线推出这一步。':'This transversal does not yet justify the step.';
      note=zh?'沿截线找到两个交点。检查平行条件、两个角的位置，以及用的是定理还是它的逆命题。':'Trace the transversal to both crossings. Check the parallel lines, the positions of the angles and the direction of the theorem.';
    }else if(s.why==='correspond'){
      title=zh?'这对边或角还没有对应上。':'This correspondence is not established.';
      note=zh?'先证明所选的两个三角形全等，再按你写的顶点顺序一一配对。':'First establish congruence for the selected triangles, then match each part in the indicated vertex order.';
    }else if(s.kind==='area'){
      title=zh?'面积相等还缺少依据。':'The area comparison needs more evidence.';
      note=zh?'两块三角形要用同一条底，另外两个顶点要在这条底的平行线上。':'Find the shared base and show that the two remaining vertices lie on a parallel line.';
    }else{
      title=zh?'这两个量相等的理由还不够。':'The chosen equality still needs justification.';
      note=zh?'看清图上的已知条件。长度要比长度，角要比角；看起来一样大，还不能证明相等。':'Check the givens. Compare lengths with lengths and angles with angles; the appearance alone is not evidence.';
    }
    return {...d,geometryExplanation:{title,note}};
  };
  return {...result,diagnostics:result.diagnostics.map(explain)};
}
